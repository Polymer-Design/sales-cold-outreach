# Split test log

Managed by the self-review skill (see `.claude/skills/self-review/SKILL.md` for the rules:
one variable per test, 50/50 arms, min 100 sends per arm before judging, max 2 concurrent
per ICP).

## Running

### EXP-001: Drafting research depth (deep vs. light)

- **Hypothesis:** the full per-lead research pass in outreach-email Step 1 (3-6 fresh facts,
  new searches, PageSpeed) doesn't move reply/interested/booked rate enough to justify its
  cost relative to a cheap variant that reuses only what lead-scoring already found
  (`score_notes`) plus free Apollo/platform-detect fields — no new searches. If true, the
  cheap variant lets significantly more leads get drafted and sent per week within the same
  cost cap, which also fixes the "too few sends to read any signal" problem independent of
  which arm wins.
- **Why this variable, not lead-scoring's research (Step 4):** scoring's cost gate
  (`.claude/skills/lead-scoring/SKILL.md` "Before Step 4") already controls cost there and
  determines tier/triage — changing it would confound "how many leads qualify" with "how
  good is the copy for leads that already qualified." This test only touches drafting, so
  tier assignment and send volume *eligibility* are identical across arms; only the research
  depth behind the copy for an already-qualified lead differs. One variable, per self-review's
  own rule.
- **Variable:** drafting research depth.
- **Arms** (50/50, assigned per lead at draft time — see outreach-email SKILL.md Step 1):
  - **deep (control):** current process unchanged — reuse `score_notes` + up to 3-6 fresh
    facts from new research (site content, PageSpeed, press/hiring searches).
  - **light (treatment):** reuse `score_notes` facts + free Apollo/`org_data`/
    `platform_detect.py` fields only. Zero new WebSearch calls. Still passes the same
    fact-check/voice gate — this is "built only from data already paid for," not "generic."
- **ICP scope:** both startups and churches (same mechanism, mechanism-level not ICP-level),
  results reportable broken out by ICP via `--icp` on `funnel.py stats`.
- **Assignment:** deterministic hash so it's reproducible without shared state —
  `python3 -c "import hashlib,sys; print(int(hashlib.md5(sys.argv[1].encode()).hexdigest(),16)%2)" "{icp}--{org-slug}--{person-slug}"`
  → 0 = deep, 1 = light. Record `research_arm: deep|light` in the draft's frontmatter and
  pass `--arm` on the `funnel.py record --stage emailed` call so results are queryable by arm.
- **Target sample:** 100 sends/arm minimum before judging reply rate (200/arm before judging
  anything subtler), per the self-review skill's own bar — 200 total before any read, 400
  before a confident one.
- **Guardrail:** this is a cost/architecture lever, not a copy variable — per
  `.claude/skills/self-review/SKILL.md`, a verdict here is **propose-only**. Self-review
  reports the comparison once sample size allows; it does not get auto-applied into a
  permanent pipeline change without Ethan's sign-off, unlike a `config/playbook.yaml` copy
  winner.
- **Started:** 2026-10-21. **Status:** running. First drafting run under this experiment
  happened 2026-10-21 (daily pipeline): 6 startups leads drafted and pushed live, 1 on the
  `light` arm (Sunlight YC S22), 5 on `deep` (Patientdesk.ai, Parametric, SendtoWin, Intryc,
  The Travel Foundry) - arm assigned per the deterministic hash, not chosen. Still far below
  the 100/200-per-arm bar needed before reading anything into results.
- **Update 2026-11-01 (biweekly review):** 71 of 113 total sends since launch now carry an
  arm: 33 `deep`, 38 `light` (the other 42 sends predate 2026-10-21 or are hot-tier drafts,
  which don't get an arm). Still under the 100/arm minimum - still collecting, no verdict.
- **Update 2026-11-15 (biweekly review):** 153 of 197 cumulative sends now carry an arm: 73
  `deep`, 80 `light` (per `funnel.py stats`). Closer to the 100/arm minimum but still under it
  on both arms - still collecting, no verdict. 0 replies across all 197 sends regardless of
  arm, so even once the sample bar clears there's no signal yet to read.
- **Update 2026-12-02 (biweekly review):** both arms clear the 100/arm minimum for the first
  time: deep 126 sends (0.8% reply), light 123 sends (0.8% reply) - identical reply rates, no
  lift either direction. Still propose-only regardless (cost/architecture lever, not copy),
  per this experiment's own guardrail. **Caveat:** light arm's one reply (Mark Morinishi,
  Peninsula Covenant Church) came from a contact who received the corrupted email from the
  2026-12-01 field-write incident (issue #36), not the real tested copy - so the result is
  thinner than the raw numbers suggest. Holding off on any propose-only verdict until a second,
  uncontaminated reply lands on either arm. See `data/reports/2026-12-02-review.md`.

Reviewed 2026-12-02 (biweekly review): volume up to 294 cumulative sends (190 startups, 104
churches). Headline finding: the churches sequence has an 11% cumulative opt-out rate
(Apollo's own `opt_out_rate` field, 11/100 delivered) - well past this skill's 1% alarm line,
and no longer a single-mailbox-single-week thing (the mailbox flagged last review was clean
this week). Recommended pausing new church-track adds campaign-wide pending Ethan's review.
Separately, found and filed issue #42: 9 PR-approved hot-tier drafts have been stuck
unpushed for up to 7 days despite the daily pipeline being told to push them first every run -
verified directly against Apollo, none of the 9 contacts exist there. First two real replies
ever logged this period, but both unreadable (Apollo API gap, issue #39) and one is
contaminated by the corrupted-email incident. See `data/reports/2026-12-02-review.md` for the
full breakdown.

Reviewed 2026-11-15 (biweekly review): volume up to 197 cumulative sends (142 startups, 55
churches), cost-cap fix from 2026-11-03 holding clean (no skipped runs since). New finding:
`ehoover@integratedchurchwebsites.com` hit 16.7% unsubscribe / 5.3% bounce in Apollo's latest
weekly rollup - both over this skill's alarm lines - recommended pausing new church-track
adds to that mailbox pending review. Zero replies across all 197 sends, so no experiment
backlog item opened. See `data/reports/2026-11-15-review.md` for the full breakdown.

Reviewed 2026-11-01 (biweekly review): first review with real send volume (113 sends,
2026-10-17 through 2026-10-30), delivery clean on 3/4 mailboxes, 0 replies/opens so far (too
early to read). No experiment cleared the sample-size bar so `config/playbook.yaml` stays
unchanged. Trailing 7-day Claude spend is over the weekly cost cap ($70.32 vs. $40), driven
by one 2026-10-30 catch-up run - next scheduled run will auto-skip; see
`data/reports/2026-11-01-review.md` for the full breakdown and recommendations.

Reviewed 2026-08-15 (biweekly review): still pre-launch, zero sends, nothing to start yet.
See `data/reports/2026-08-15-review.md`.

Reviewed 2026-09-01 (biweekly review): no change since last review, still pre-launch, zero
sends, nothing to start yet. See `data/reports/2026-09-01-review.md`.

Reviewed 2026-09-15 (biweekly review): no change since last review, still pre-launch, zero
sends, nothing to start yet. See `data/reports/2026-09-15-review.md`.

Reviewed 2026-10-01 (biweekly review): still pre-launch, zero sends, nothing to start yet.
Root cause now identified: Apollo Free plan has blocked `mixed_people/search` since
2026-08-03 (issue #3), stalling ingestion independent of mailbox/case-study status. See
`data/reports/2026-10-01-review.md`.

Reviewed 2026-10-15 (biweekly review): `mode` flipped to `live` 2026-10-14, issue #3 is
resolved, and ingestion now works end to end (59 leads: 50 startups + 9 churches). Still
nothing to start, but for a new reason: all 25 scored startup leads came back `cold` (top
score 45 vs. `warm_min: 50`) — no drafts exist yet to assign an arm to. Root cause is
`icp-startups.yaml` pulling off-ICP firmographic noise (no vertical filter by design); see
`data/reports/2026-10-15-review.md` recommendation 1. First experiment still opens once a
real batch clears the warm-tier cutoff and drafting starts.

## Backlog (ideas, not started)

- Subject: 2-3 word noun phrase vs. question form
- First line: observation about their site vs. observation about their trigger event
- CTA: "worth 15 minutes?" vs. named-day suggestion ("free Thursday afternoon?")
- Proof: case study sentence vs. plain capability statement (tests whether proof helps
  before the case study library exists)
- Send time: 9am vs. 2pm recipient-local

## Completed

| Closed | ICP | Variable | Arms | Verdict | Change made |
|---|---|---|---|---|---|
