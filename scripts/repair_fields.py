#!/usr/bin/env python3
"""Rebuild every enrolled contact's Apollo email fields from its draft, with draft_fields.py.

Why (2026-12-01): pushes built these fields by hand. 22 contacts got a first email whose
subject was the raw draft text and whose body was email 3, and every body carried the
draft's hard wraps, so sent emails broke mid-sentence. Apollo fills these fields in at send
time, so fixing them fixes every email that hasn't gone out yet.

For each contact still active in a sequence:
  - email 1 already went out broken (multi-line/markup subject, or email 1 body == email 3
    body) and steps remain: they never saw the real first email, so the remaining steps send
    it next. Email 1 subject = real subject (steps 2-3 reply in that thread), email 2 body =
    real email 1, email 3 body = real email 2. Email 3 ("no pressure") is dropped; they
    effectively got it already.
  - otherwise: all six fields from the draft, unwrapped.
Finished or bounced contacts are only reported.

Usage (CI, needs APOLLO_API_KEY):
  python scripts/repair_fields.py            # dry run: report only
  python scripts/repair_fields.py --apply    # write the fields
"""

import argparse
import json
from datetime import datetime, timedelta, timezone
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import apollo_client as ac  # noqa: E402
import draft_fields as df  # noqa: E402

REPO_ROOT = Path(__file__).resolve().parent.parent
DRAFTS = REPO_ROOT / "data/queue/drafts"


def draft_index() -> dict:
    """Drafts record the Apollo id under several keys (contact id, person id, resolved id),
    so index every one of them, plus name|org as a last resort."""
    idx = {}
    for f in DRAFTS.glob("*.md"):
        text = f.read_text()
        head = text.split("\n---", 1)[0] if text.startswith("---") else ""
        for key in ("apollo_contact_id_pushed", "apollo_contact_id_resolved",
                    "apollo_contact_id", "apollo_person_id"):
            for m in re.finditer(rf"^{key}:\s*(\S+)", head, re.M):
                idx.setdefault(m.group(1), f)
        name = re.search(r"^contact_name:\s*(.+)$", head, re.M)
        org = re.search(r"^organization:\s*(.+)$", head, re.M)
        if name and org:
            idx.setdefault(f"{name.group(1).strip().lower()}|{org.group(1).strip().lower()}", f)
    return idx


def enrolled(seq_id: str) -> list[dict]:
    out, page = [], 1
    while True:
        r = ac._req("POST", "contacts/search",
                    {"emailer_campaign_ids": [seq_id], "per_page": 100, "page": page})
        out += r.get("contacts", [])
        if page >= (r.get("pagination") or {}).get("total_pages", 1):
            return out
        page += 1


def junk_name(c: dict) -> str:
    """Names that would read wrong in a {{first_name}}/{{last_name}} merge or a To: line."""
    first, last = (c.get("first_name") or "").strip(), (c.get("last_name") or "").strip()
    local = (c.get("email") or "").split("@")[0].lower()
    if not first:
        return "no first name"
    for part, label in ((first, "first"), (last, "last")):
        if not part:
            continue
        letters = re.sub(r"[^A-Za-z]", "", part)
        if len(letters) <= 1:
            return f"{label} name is an initial"
        if 2 <= len(letters) <= 4 and not re.search(r"[aeiouyAEIOUY]", letters):
            return f"{label} name has no vowels"
        if part.isupper() and len(letters) > 3:
            return f"{label} name is all caps"
    # The email often has the real surname: dustin.sachs@ vs a last name of "Dcs".
    m = re.match(r"([a-z]+)[._-]([a-z]{3,})$", local)
    if m and last and m.group(1) == first.lower() and m.group(2) != last.lower():
        return f"email says {m.group(2).title()}"
    return ""


def broken_first(tf: dict, ids: dict) -> bool:
    s1 = tf.get(ids["cold_email_1_subject"]) or ""
    b1 = (tf.get(ids["cold_email_1_body"]) or "").strip()
    b3 = (tf.get(ids["cold_email_3_body"]) or "").strip()
    return "\n" in s1 or bool(df.MARKUP.search(s1)) or (b1 and b1 == b3)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--apply", action="store_true")
    ap.add_argument("--report", default=str(REPO_ROOT / "data/reports/apollo-field-repair.json"))
    args = ap.parse_args()
    if args.apply:
        ac.assert_live_or_exit("repair-fields")

    ids = ac.load_yaml("config/system.yaml")["apollo_custom_fields"]
    domains = ac.load_yaml("config/domains.yaml")
    seqs = {v["sequence_id"]: k for k, v in domains.items() if isinstance(v, dict) and v.get("sequence_id")}
    drafts = draft_index()
    report = {"applied": args.apply, "fixed": [], "reordered": [], "finished_broken": [],
              "no_draft": [], "bad_draft": [], "errors": [], "junk_names": [], "field_problems": [],
              "active": []}

    for seq_id, icp in seqs.items():
        for c in enrolled(seq_id):
            st = next((s for s in c.get("contact_campaign_statuses") or []
                       if s.get("emailer_campaign_id") == seq_id), {})
            who = {"id": c["id"], "name": c.get("name"), "org": c.get("organization_name"),
                   "icp": icp, "status": st.get("status"), "step": st.get("current_step_position")}
            tf = c.get("typed_custom_fields") or {}
            was_broken = broken_first(tf, ids)
            junk = junk_name(c)
            if junk:
                report["junk_names"].append({**who, "first": c.get("first_name"),
                                             "last": c.get("last_name"), "email": c.get("email"),
                                             "why": junk})
            if st.get("status") == "active":
                bad = [k for k, fid in ids.items() if fid in tf and ("{{" in (tf[fid] or "")
                       or df.MARKUP.search(tf[fid] or "") or "<br>" in (tf[fid] or ""))]
                if bad:
                    report["field_problems"].append({**who, "fields": bad})
            if st.get("status") == "active":
                report["active"].append({**who, "added": st.get("added_at"),
                                         "mailbox": st.get("send_email_from_email_address")})
            if st.get("status") != "active":
                if was_broken:
                    report["finished_broken"].append(who)
                continue
            f = (drafts.get(c["id"]) or drafts.get(c.get("person_id") or "")
                 or drafts.get(f"{(c.get('name') or '').lower()}|{(c.get('organization_name') or '').lower()}"))
            if not f:
                report["no_draft"].append(who)
                continue
            try:
                e = df.parse(f.read_text())
                errs = df.check(e)
                if errs:
                    raise ValueError("; ".join(errs))
            except ValueError as ex:
                report["bad_draft"].append({**who, "draft": f.name, "why": str(ex)})
                continue
            (s1, b1), (s2, b2), (s3, b3) = e[1], e[2], e[3]
            # The REST API doesn't always return current_step_position. Step 1 sends the day
            # a contact is added, so anyone added over a day ago has had email 1.
            step = st.get("current_step_position")
            if step is None and st.get("added_at"):
                added = datetime.fromisoformat(st["added_at"].replace("Z", "+00:00"))
                step = 2 if datetime.now(timezone.utc) - added > timedelta(days=1) else 1
            who["step"], who["was_broken"] = step, was_broken
            if was_broken and (step or 1) >= 2:
                new = {"cold_email_1_subject": s1, "cold_email_1_body": b1,
                       "cold_email_2_subject": s1, "cold_email_2_body": b1,
                       "cold_email_3_subject": s2, "cold_email_3_body": b2}
                bucket = "reordered"
            else:
                new = {"cold_email_1_subject": s1, "cold_email_1_body": b1,
                       "cold_email_2_subject": s2, "cold_email_2_body": b2,
                       "cold_email_3_subject": s3, "cold_email_3_body": b3}
                bucket = "fixed"
            payload = {ids[k]: v for k, v in new.items()}
            if all(tf.get(k) == v for k, v in payload.items()):
                continue
            if args.apply:
                try:
                    ac._req("PUT", f"contacts/{c['id']}", {"typed_custom_fields": payload})
                except SystemExit as ex:
                    report["errors"].append({**who, "why": str(ex)})
                    continue
            report[bucket].append({**who, "draft": f.name})

    Path(args.report).parent.mkdir(parents=True, exist_ok=True)
    Path(args.report).write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps({k: (len(v) if isinstance(v, list) else v) for k, v in report.items()}, indent=2))


if __name__ == "__main__":
    main()
