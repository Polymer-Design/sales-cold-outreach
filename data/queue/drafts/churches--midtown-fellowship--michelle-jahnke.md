---
contact_name: Michelle Jahnke
contact_title: Communications Director
organization: Midtown Fellowship
icp: churches
apollo_contact_id: 54ec223b746869444c2a5556
score_total: 74
tier: warm
research_arm: light
status: pushed
drafted_at: 2026-12-08
pushed_at: 2026-12-08
---

## research
- research_arm: light per EXP-001 - no new searches run for drafting; facts below are
  reused from lead-scoring's score_notes only.
- Footer reads "(c) 2015, Midtown Fellowship" - an 11-year-stale copyright (source:
  score_notes, WebFetch midtowncolumbia.com, 2026-12-07)
- "A Family of Churches in Columbia, SC" with Downtown, Two Notch, and Lexington sites each
  on its own domain (source: score_notes, WebFetch midtowncolumbia.com, 2026-12-07)
- Confirmed midtowncolumbia.churchcenter.com subdomain (church_crawler signal) - Planning
  Center is the system of record (source: score_notes)
- platform_detect.py: squarespace -> new_build_track

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, used once in email_1)

## email_1
subject: the 2015 footer
body: |
  Hey Michelle,

  Midtown's footer still reads "(c) 2015, Midtown Fellowship," 11 years behind. That's a
  long time for a site to run on its own.

  You're already on Planning Center across Downtown, Two Notch, and Lexington. We'd build
  a site tied directly to it, so service times and content stay current without someone
  catching it after a decade.

  We did that for Landmark Church and grew organic search sessions 29.5% with zero paid
  spend.

  Worth 15 minutes?

  God Bless,
  Ethan

## email_2
subject: three sites, one system
body: |
  Hey Michelle,

  Midtown's three locations, Downtown, Two Notch, and Lexington, each run on their own
  domain. That's three places to keep current instead of one.

  A build tied to Church Center pulls all three under one system, so updates happen once
  instead of three times.

  Up for a quick call?

  God Bless,
  Ethan

## email_3
subject: one last note
body: |
  Hey Michelle,

  If refreshing Midtown's site isn't a priority right now, no worries at all.

  If it is, we'd tie it to the Planning Center setup you've already got across all three
  locations, so it doesn't sit for another decade.

  Open to chatting if the timing's right?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-08
notes:
- "(c) 2015" 11-year-stale footer -> verified against score_notes (WebFetch midtowncolumbia.com, 2026-12-07, same run that scored this lead)
- Downtown/Two Notch/Lexington each on own domain -> verified against same score_notes
- Planning Center / churchcenter.com subdomain -> verified against score_notes church_crawler signal
- Landmark Church proof "29.5%" organic search sessions -> matches knowledge/case-studies/landmark-church.md exactly, track new_build matches this lead's new_build_track
- voice_check.py: pass
- word counts within band (checked below)
- sign-off "God Bless,/ Ethan" matches churches ICP rule
