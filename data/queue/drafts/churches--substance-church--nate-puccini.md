---
contact_name: Nate Puccini
contact_title: Executive Pastor
organization: Substance Church
icp: churches
apollo_contact_id: 6693c76add82360001b7d670
score_total: 70
tier: warm
research_arm: light
status: pushed
drafted_at: 2026-12-12
pushed_at: 2026-12-12
pushed_via_mailbox: ethan@integratedchurchwebsites.com
---

## research
- research_arm: light per EXP-001 - no new searches run for drafting; facts below are reused from lead-scoring's score_notes only.
- Confirmed multisite megachurch: 4 Minneapolis-St Paul campuses plus 1 in Monterrey, Mexico (source: score_notes, Wikipedia, 2026-12-11)
- Confirmed substancechurch.churchcenter.com subdomain - Planning Center is the system of record (source: score_notes, church_crawler signal)
- Main site (substancechurch.com) failed to load on both platform_detect.py and a follow-up WebFetch attempt, 2026-12-11 (source: score_notes)
- platform_detect.py: unreachable -> new_build_track (fallback default, not independently reconfirmed this run)

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, email_1)
- knowledge/pagespeed-benchmark.md (status: approved, coastalcc.org 0.9s desktop LCP, email_2)

## email_1
subject: the site that wouldn't load
body: |
  Hey Nate,

  Substancechurch.com didn't load for us this week, across five campuses in two
  countries that's the one front door everyone shares.

  You're already running Planning Center behind the scenes. We'd build a site tied
  directly to it, so Minneapolis-St Paul and Monterrey both show up reliably.

  One similar migration off a template builder grew organic search sessions 29.5% with
  zero paid spend.

  Worth 15 minutes?

  God Bless,
  Ethan

## email_2
subject: five campuses, one site
body: |
  Hey Nate,

  Running five campuses across two countries on Planning Center takes real
  coordination, and that's exactly where a site that isn't built around it starts to
  show, especially one that's hard to even reach.

  We'd build one site tied directly to Planning Center for every campus. One of our
  own church builds loads in 0.9s on desktop, per our benchmark.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note, substance church
body: |
  Hey Nate,

  Still thinking about substancechurch.com not loading when we checked.

  Happy to record a free 5-minute Loom walking through what we saw, or send a one-page
  punch list. Either one's yours to keep.

  Want one?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-12
notes:
- "didn't load" -> matches score_notes verbatim (platform_detect.py + WebFetch both failed 2026-12-11), dated the day before drafting, not stale
- "five campuses... two countries" -> matches score_notes (4 Minneapolis-St Paul + 1 Monterrey, Mexico, Wikipedia 2026-12-11)
- Planning Center -> confirmed via churchcenter_subdomain signal, independent of the broken-site finding
- Landmark Church 29.5% organic search growth, zero paid spend -> matches knowledge/case-studies/landmark-church.md verbatim, track new_build matches this lead's track, used in email_1 only
- coastalcc.org 0.9s desktop LCP -> matches knowledge/pagespeed-benchmark.md (status: approved), like-for-like desktop number, referred to by domain only, used in email_2 only (no repeated proof point)
- No pricing claims made
- voice_check.py: pass
- word counts: email_1 69, email_2 71, email_3 39 - all within band
- sign-off "God Bless," + "Ethan" matches churches convention
- research_arm: light correctly reused only score_notes facts, no new searches run during drafting
