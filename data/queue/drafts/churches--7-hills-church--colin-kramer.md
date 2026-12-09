---
contact_name: Colin Kramer
contact_title: Communications Pastor | Director of Marketing Strategy & Operations
organization: 7 Hills Church
icp: churches
apollo_contact_id: 5d53c232f651253a323b1de9
score_total: 85
tier: hot
research_arm: deep
status: pushed
drafted_at: 2026-12-07
pushed_at: 2026-12-08
---

## research
- Stale "© 2024 7 Hills Church" footer despite 2026 events throughout the homepage (source:
  score_notes, WebFetch 7hillschurch.tv, 2026-12-07)
- Two conflicting Florence campus service-time listings in two different homepage blocks
  (9:00a/11:00a/1:00p EST vs. 8:00a/9:45a/11:30a/1:00p EST) (source: score_notes, WebFetch
  7hillschurch.tv, 2026-12-07)
- Dead "#" link on the Heart for the House banner; "Watch Live In" countdown stuck at
  "0d 0h 0m 0s" (source: score_notes, WebFetch 7hillschurch.tv, 2026-12-07)
- Confirmed 7hillschurch.churchcenter.com subdomain (church_crawler signal) - Planning
  Center is the system of record (source: score_notes)
- platform_detect.py: webflow -> subscription_track

## proof_used
- knowledge/business-overview.md#monthly-plans (plain capability statement - no
  subscription-track case study exists yet per knowledge/case-studies/README.md, so no
  case study cited; Care plan price cited from the approved November 2026 pricing section)

## email_1
subject: the 2024 footer
body: |
  Hey Colin,

  7 Hills' footer still reads "© 2024," the Heart for the House banner's "View Details"
  link goes to "#," and the Watch Live countdown is stuck at "0d 0h 0m 0s." Small things,
  but they're the first thing a visitor hits on your homepage.

  Care gets those kinds of fixes handled as they come up instead of sitting on a list, for
  $500/month.

  Worth 15 minutes to see if it's a fit?

  God Bless,
  Ethan

## email_2
subject: two schedules, one Florence campus
body: |
  Hey Colin,

  7 Hills' Florence campus lists two different service schedules in two different spots on
  the homepage, 9/11/1 in one block, 8/9:45/11:30/1 in another. A first-time visitor has no
  way to know which one is right.

  Care keeps things like that caught and fixed as part of an ongoing plan, $500/month,
  instead of waiting for someone to notice.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note, 7 hills
body: |
  Hey Colin,

  Your footer still says 2024, and the Watch Live countdown is stuck at zero.

  I can record a quick 5-minute Loom of your homepage with what I'd fix first. Free, no call needed.

  Worth sending?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-07
notes:
- Stale 2024 footer, dead Heart for the House link, stuck countdown -> all verified this
  session's own WebFetch of 7hillschurch.tv, 2026-12-07
- Conflicting Florence service times -> matches score_notes verbatim, same WebFetch
- Track/proof consistency: platform_detect returned webflow -> subscription_track; no
  case study cited (none exists for subscription_track yet), only
  knowledge/business-overview.md#monthly-plans - correct per Step 0
- Care $500/mo -> matches knowledge/business-overview.md exactly, cited alone (no build
  timeline attached, correct for a monthly plan, not a build)
- scripts/voice_check.py: pass
- word counts: email_1 74, email_2 66, email_3 36 - all within band
- cohesion: two distinct site-defect angles (footer/dead-link/countdown vs. conflicting
  service times) plus closer, proof used once, no repeated claims
