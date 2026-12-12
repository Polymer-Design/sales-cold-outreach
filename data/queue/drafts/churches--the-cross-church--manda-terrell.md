---
contact_name: Manda Terrell
contact_title: Director of Communications
organization: The Cross Church
icp: churches
apollo_contact_id: 54a86c9c74686938c77f7d00
score_total: 68
tier: warm
research_arm: light
status: pushed
drafted_at: 2026-12-12
pushed_at: 2026-12-12
pushed_via_mailbox: ehoover@integratedchurchwebsites.com
---

## research
- research_arm: light per EXP-001 - no new searches run for drafting; facts below are reused from lead-scoring's score_notes only.
- Confirmed churchcenter_subdomain - Planning Center is the system of record (source: score_notes, church_crawler signal)
- Live "RAISE THE CROSS" capital-campaign link (raisethecross.info) from a 2016-2022 campaign still resolves on the homepage; site footer still reads "Copyright 2022" (source: score_notes, WebFetch raisethecross.info, 2026-12-10)
- platform_detect.py: wordpress -> new_build_track (source: score_notes, 2026-12-10)

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, email_1)
- knowledge/pagespeed-benchmark.md (status: approved, coastalcc.org 0.9s desktop LCP, email_2)

## email_1
subject: your footer still says 2022
body: |
  Hey Manda,

  The Cross Church's site footer still reads "Copyright 2022," and the old "Raise the
  Cross" campaign link from that era is still live on the homepage.

  You're already running Planning Center day to day. We'd build a site tied directly to
  it, so what's on the homepage matches what's actually happening now.

  One similar migration off a template builder grew organic search sessions 29.5% with
  zero paid spend.

  Worth 15 minutes?

  God Bless,
  Ethan

## email_2
subject: what a stale footer signals
body: |
  Hey Manda,

  Following up: a stale copyright year and an old campaign link are the kind of thing
  visitors notice even if they never say it, it reads as unattended.

  We'd build one site tied directly to Planning Center, loading fast: one of our own
  church builds hits 0.9s on desktop.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note, the cross church
body: |
  Hey Manda,

  Still thinking about that "Copyright 2022" footer and the old campaign link still
  sitting on the homepage.

  Happy to record a free 5-minute Loom walking through what we saw, or send a one-page
  punch list. Either one's yours to keep.

  Want one?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-12
notes:
- "Copyright 2022" footer + live "Raise the Cross" campaign link -> matches score_notes verbatim (WebFetch raisethecross.info, 2026-12-10)
- Planning Center -> confirmed via churchcenter_subdomain signal, independent of the stale-site finding
- Landmark Church 29.5% organic search growth, zero paid spend -> matches knowledge/case-studies/landmark-church.md verbatim, track new_build matches this lead's track, used in email_1 only
- coastalcc.org 0.9s desktop LCP -> matches knowledge/pagespeed-benchmark.md (status: approved), referred to by domain only, used in email_2 only (no repeated proof point)
- No pricing claims made
- voice_check.py: pass
- word counts: email_1 76, email_2 61, email_3 47 - all within band
- sign-off "God Bless," + "Ethan" matches churches convention
- research_arm: light correctly reused only score_notes facts, no new searches run during drafting
