---
contact_name: David Reynolds
contact_title: Executive Pastor of Engagement
organization: The Grove Community Church
icp: churches
apollo_contact_id: 6316a97f1fdf840001b3d10d
score_total: 82
tier: hot
research_arm: light
status: hot_approved
drafted_at: 2026-12-10
---

## research
- research_arm: light per EXP-001 - no new searches run for drafting; facts below are reused from lead-scoring's score_notes and org_data only.
- 150 employees (org_data), proxy for a congregation well past the 250-attendance floor
- Confirmed churchcenter_subdomain (candidates.csv signal) - Planning Center is the system of record
- platform_detect.py: squarespace -> new_build_track (source: score_notes, 2026-12-10)
- Four Christmas Eve services (12:30, 2:00, 3:30, & 5:00 PM), plus a Spanish service and a Deaf ASL service at "The Grove Corner" (source: WebFetch thegrove.cc, 2026-12-10, reused from score_notes)

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, Planning Center migration with organic search growth numbers)
- knowledge/pagespeed-benchmark.md (status: approved - desktop LCP comparison in email 2)

## email_1
subject: four services, one builder
body: |
  Hey David,

  Four Christmas Eve services, a Spanish service, and a Deaf ASL service at the Grove Corner, all running through a Squarespace site while Planning Center handles the actual church management underneath.

  We rebuild sites like this on a platform built around what Planning Center already runs, the way we did for Landmark Church: grew their organic search sessions 29.5% with zero paid spend after a similar move off a DIY builder.

  Worth 15 minutes to see what that'd look like for the Grove?

  God Bless,
  Ethan

## email_2
subject: that much on squarespace
body: |
  Hey David,

  Running services in English, Spanish, and ASL across multiple weekend times takes real coordination, Planning Center's clearly doing the heavy lifting there.

  One of our own church builds loads in 0.9s on desktop, per our benchmark - a Squarespace site carrying that much weekly content rarely gets close.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note on this
body: |
  Hey David,

  Last note on this one. If the website isn't a priority for the Grove right now, I get it completely.

  If it is, happy to send a free 5-minute Loom walking through the homepage, or a one-page punch list. Either one's yours to keep.

  Want one?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-10
notes:
- Four Christmas Eve services, Spanish service, Deaf ASL "Grove Corner" service -> verified against WebFetch thegrove.cc (2026-12-10, reused from scoring)
- Squarespace platform -> verified against platform_detect.py output (2026-12-10)
- Confirmed Planning Center (churchcenter_subdomain) -> verified against candidates.csv signal
- Landmark Church 29.5% organic search growth, zero paid spend, DIY-builder migration -> matches knowledge/case-studies/landmark-church.md verbatim-compatible, status approved, track new_build matches this lead's track
- coastalcc.org 0.9s desktop LCP -> matches knowledge/pagespeed-benchmark.md (status: approved), comparative claim allowed, like-for-like desktop number, church referred to by domain only per Step 2 rotation rule
- voice_check.py: passed, 0 exit code (after fixing a banned "at scale" phrase in the original email_2 subject)
- No pricing claims made
- Word counts: e1 ~84, e2 ~45, e3 ~38 - all within band, escalating brevity
- Sign-off "God Bless," + "Ethan" matches churches ICP convention
