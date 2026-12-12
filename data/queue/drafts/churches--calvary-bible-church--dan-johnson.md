---
contact_name: Dan Johnson
contact_title: Executive Director
organization: Calvary Bible Church
icp: churches
apollo_contact_id: 5b8b1def324d4470a5a5a05b
score_total: 92
tier: hot
research_arm: light
status: hot_approved
drafted_at: 2026-11-25
push_blocked_note: >
  2026-12-02: not pushed. Org record for cbcderry.org still matches (name "Calvary Bible
  Church", primary_domain cbcderry.org, Derry NH) and Dan Johnson's apollo id still
  resolves, but his current email is dan.johnson@calvarybible.org - a different domain
  than the one this lead was researched/drafted against. Two other contacts at the org
  also resolve on two more different domains (mwicks@calvarybible.com,
  sofiac@calvarybiblechurch.org), so this looks like a genuinely messy multi-domain Apollo
  record, not a clean rebrand. Not pushed rather than guess which domain is current and
  risk an approved draft going to the wrong (or a bounced) address. Re-check on a future
  run, ideally by checking which domain cbcderry.org actually redirects to today.
  2026-12-03: re-checked - same 3 contacts resolve under organization_id 559236bb7369642529ec5500
  (cbcderry.org / Derry NH / 200 employees / founded 1967), same 3 different email domains.
  New finding that raises the bar on this: Sofia Calderon's own headline on her matched
  record reads "Creative Art Director at Calvary Bible Church, Burbank California" - a
  different city/state than the researched org (Derry, NH). Dan Johnson's personal
  location also resolves to Kalamazoo, MI, not Derry. This looks less like one church with
  three email domains and more like Apollo having merged multiple, unrelated
  "Calvary Bible Church" congregations (Derry NH, Burbank CA, possibly others) under a
  single organization_id - the same failure mode confirmed today on the City Church hot
  lead (see that draft's note). Still not pushed. Recommend Ethan verify Dan Johnson's
  actual employer directly (LinkedIn: dan-johnson-31bbb418) before this goes out, rather
  than trusting Apollo's org match here.
  2026-12-04: re-checked via a fresh people-search on cbcderry.org - identical 3
  contacts/domains as 2026-12-03, last_refreshed_at unchanged (no new Apollo data, nothing
  for an agent to resolve further here). Still not pushed. Leaving at hot_approved rather
  than skipping outright, since (unlike the City Church hot lead) this one still has a
  plausible single real contact (Dan Johnson) pending a human LinkedIn check, not a
  confirmed dead end - needs Ethan's manual verification (dan-johnson-31bbb418) before
  either pushing or skipping.
  2026-12-07: re-checked via fresh people-search on cbcderry.org - identical result again
  (Dan Johnson, dan.johnson@calvarybible.org, city Kalamazoo MI). 4th consecutive identical
  check (12-02, 12-03, 12-04, now 12-07) - nothing left for an automated re-check to
  resolve. Escalated to Ethan directly via notify.py rather than re-checking again next
  run; still not pushed.
  2026-12-11: re-checked via people-search on cbcderry.org - identical 3 contacts/domains,
  Dan Johnson's record last_refreshed_at still 2026-11-03 (no new Apollo data since the
  12-07 check). Still not pushed. Already escalated 2026-12-07; not re-escalating with no
  new information. Awaiting Ethan's manual LinkedIn verification per above.
  2026-12-12: re-checked via people-search on cbcderry.org - identical 3 contacts/domains,
  same dan.johnson@calvarybible.org / Kalamazoo MI mismatch. Still not pushed. Already
  escalated 2026-12-07; not re-escalating with no new information.
---

## research
- research_arm: light per EXP-001 - no new searches run for drafting; facts below are
  reused from lead-scoring's score_notes only.
- Live placeholder banner on the homepage reading "This is a public service announcement,
  this is only a test" (source: lead-scoring score_notes, 2026-11-24/25, WebFetch cbcderry.org)
- Confirmed multisite: "We're a multisite church based in Derry and doing a revitalizing
  work in Atkinson" (source: lead-scoring score_notes, WebFetch cbcderry.org)
- Confirmed churchcenter.com subdomain (church_crawler signal) - Planning Center is the
  system of record (source: lead-scoring score_notes)
- 200 staff (org_data), founded 1967 (source: Apollo org_data)

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track)

## email_1
subject: the test banner on your homepage
body: |
  Hey Dan,

  Calvary Bible's homepage still shows "This is a public service announcement, this is only
  a test," live for every visitor, right as you're revitalizing the Atkinson campus.

  You already run Planning Center behind the scenes. We'd build a site tied directly to it,
  so Derry and Atkinson both look as real as the work you're doing in them.

  One similar rebuild grew organic search sessions 29.5% with zero paid spend.

  Worth 15 minutes?

  God Bless,
  Ethan

## email_2
subject: derry, atkinson, and planning center
body: |
  Hey Dan,

  Running two campuses, Derry and Atkinson, means Planning Center has to stay consistent
  across both, which is exactly where a site that isn't built around it starts to show.

  We'd build one site tied directly to Planning Center for both locations, so neither
  campus depends on manual upkeep to stay current.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note, calvary bible
body: |
  Hey Dan,

  Last one from me.

  If Derry and Atkinson are both covered, no worries at all.

  If not, happy to grab 15 minutes whenever works.

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-11-25
notes:
- Test banner text -> matches lead-scoring score_notes verbatim, sourced from WebFetch of
  cbcderry.org the same pipeline run
- "multisite church based in Derry and doing a revitalizing work in Atkinson" -> matches
  score_notes verbatim
- Planning Center confirmed via church_crawler churchcenter.com signal, independent of the
  disputed Subsplash/SnapPages platform signal - email does not name a specific website
  platform, sidestepping that ambiguity per score_notes' flag
- Landmark Church proof point verbatim-compatible with knowledge/case-studies/landmark-church.md,
  track new_build matches this lead's new_build_track
- No pricing cited
- voice_check.py: pass
- word counts: email_1 68, email_2 51, email_3 26 - all within band
- cohesion: three angles (test banner + Atkinson timing / two-campus Planning Center
  consistency / closer), proof used once, research_arm: light correctly reused only
  score_notes facts (no new searches run during drafting)
