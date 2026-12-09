#!/usr/bin/env python3
"""Turn a draft file into the six Apollo email fields, and refuse anything malformed.

Every push used to have the agent pick each email's subject and body out of the draft by
hand. On 2026-11-04, 11-06 and 11-19 that went wrong for 22 contacts: the email 1 subject
field got the whole raw draft text (email 1, email 2 and part of email 3, markdown and
all), and the email 1 body field got email 3's body. Apollo sent exactly that. This
script is now the only way the fields get built.

Draft format (data/queue/drafts/*.md):

    ## email_1
    subject: the run-together nav text
    body: |
      Hey Madeleine,
      ...

Usage:
  python scripts/draft_fields.py <draft.md>          # prints {"typed_custom_fields": {...}}
  python scripts/draft_fields.py <draft.md> --names  # same, keyed by field name
Exits 1 with the reason if any email is missing or fails a check.
"""

import argparse
import json
import re
import sys
from pathlib import Path

import yaml

REPO_ROOT = Path(__file__).resolve().parent.parent
GREETINGS = ("Hey ", "Hi ", "Hello ")
MARKUP = re.compile(r"^\s*(##|subject:|body:\s*\|)", re.M)


def unwrap(body: str) -> str:
    """Drafts are hard-wrapped at ~90 characters; an email shouldn't break mid-sentence.
    Inside a paragraph, a line that ran long was wrapped, so join it to the next. Short
    lines (a sign-off like "God Bless," / "Ethan") stay on their own."""
    paras = []
    for para in body.split("\n\n"):
        out = []
        for line in para.split("\n"):
            if out and len(out[-1]) >= 60:
                out[-1] += " " + line.strip()
            else:
                out.append(line.rstrip())
        paras.append("\n".join(out))
    return "\n\n".join(paras)


def parse(text: str) -> dict:
    out = {}
    for n in (1, 2, 3):
        m = re.search(rf"^## email_{n}\s*\n(.*?)(?=^## |\Z)", text, re.M | re.S)
        if not m:
            raise ValueError(f"no '## email_{n}' section")
        sec = m.group(1)
        sm = re.search(r"^subject:[ \t]*(.+?)[ \t]*$", sec, re.M)
        bm = re.search(r"^body:[ \t]*\|[ \t]*\n(.*)", sec, re.M | re.S)
        if not sm or not bm:
            raise ValueError(f"email_{n}: needs a 'subject:' line and a 'body: |' block")
        subject = sm.group(1).strip().strip('"')
        lines = bm.group(1).rstrip().split("\n")
        indent = min((len(l) - len(l.lstrip()) for l in lines if l.strip()), default=0)
        body = unwrap("\n".join(l[indent:] for l in lines).strip()) + "\n"
        out[n] = (subject, body)
    return out


def check(emails: dict) -> list[str]:
    errs, bodies = [], [b for _, b in emails.values()]
    for n, (subject, body) in emails.items():
        if not subject or "\n" in subject or len(subject) > 80 or MARKUP.search(subject):
            errs.append(f"email_{n} subject isn't a single short line: {subject[:60]!r}")
        if not body.startswith(GREETINGS):
            errs.append(f"email_{n} body doesn't open with a greeting: {body[:40]!r}")
        if MARKUP.search(body) or "<br>" in body or "{{" in body or "{{" in subject:
            errs.append(f"email_{n} body contains draft markup")
    if len(set(bodies)) < 3:
        errs.append("two emails have the same body")
    return errs


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("draft")
    ap.add_argument("--names", action="store_true")
    args = ap.parse_args()
    try:
        emails = parse(Path(args.draft).read_text())
    except ValueError as e:
        sys.exit(f"{args.draft}: {e}")
    errs = check(emails)
    if errs:
        sys.exit(f"{args.draft}: refusing to build fields:\n  " + "\n  ".join(errs))
    ids = yaml.safe_load((REPO_ROOT / "config/system.yaml").read_text())["apollo_custom_fields"]
    fields = {}
    for n, (subject, body) in emails.items():
        fields[f"cold_email_{n}_subject"] = subject
        fields[f"cold_email_{n}_body"] = body
    if not args.names:
        fields = {ids[k]: v for k, v in fields.items()}
    print(json.dumps({"typed_custom_fields": fields}, indent=2))


if __name__ == "__main__":
    main()
