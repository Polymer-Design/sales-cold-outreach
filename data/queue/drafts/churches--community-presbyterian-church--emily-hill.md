---
contact_name: Emily Hill
contact_title: Creative Communications Director
organization: Community Presbyterian Church
icp: churches
apollo_contact_id: 55714b197369642c566e4800
score_total: 71
tier: warm
research_arm: deep
status: pushed
pushed_at: 2026-12-04T13:12:24Z
pushed_via_mailbox: ethan@integratedchurchwebsites.com
apollo_contact_id_resolved: 6b12bc3772f96200180d35ee
drafted_at: 2026-12-03
---

## research
- Homepage lists "CHRISTMAS FOR THE VALLEY | 7 SERVICES | FREE RESERVATIONS" and three
  Sunday services (8:30/10/11:30) (source: score_notes, WebFetch cpcdanville.org, 2026-12-03)
- Confirmed churchcenter.com subdomain (candidates.csv signal, slug 'cpcdanville',
  found_at 2026-11-05) - Planning Center is the system of record
- Mobile PageSpeed: 59 performance, LCP 15.1s (source: scripts/pagespeed_check.py,
  2026-12-03)
- Platform confirmed Squarespace (source: scripts/platform_detect.py, 2026-12-03)

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, used once in email_1)

## email_1
subject: 15 seconds to load
body: |
  Hey Emily,

  CPC's homepage takes 15 seconds to load on mobile, right as "Christmas for the Valley"
  asks people to reserve a seat for one of seven services.

  You're already running Planning Center behind the scenes. We'd build a site tied
  directly to it, so reserving a seat doesn't mean fighting a slow Squarespace page first.

  One similar rebuild grew a multi-site church's organic search sessions 29.5% with zero
  paid spend.

  Worth 15 minutes?

  God Bless,
  Ethan

## email_2
subject: Core, four weeks, live
body: |
  Hey Emily,

  For a rebuild like this, Core fits: $6,500, live in 4 weeks.

  Fixed price, fixed timeline, and your team keeps full control of the site afterward, no
  developer needed to add the next Christmas or Easter page.

  Want to jump on a call about scope for CPC?

  God Bless,
  Ethan

## email_3
subject: no pressure, Emily
body: |
  Hey Emily,

  Still thinking about that 15-second mobile load with Christmas for the Valley going live.

  I can record a quick 5-minute Loom of your homepage with what I'd fix first. Free, no call needed.

  Worth sending?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-03
notes:
- "Christmas for the Valley... 7 services" and 3 Sunday services -> re-verified against
  research block, sourced same-day WebFetch cpcdanville.org 2026-12-03
- Mobile PageSpeed 15.1s LCP -> matches research block, sourced same-day
  scripts/pagespeed_check.py 2026-12-03, cited as a raw fact about the lead's own site
  (not a comparative claim), per knowledge/pagespeed-benchmark.md constraint
- Planning Center confirmed via church_crawler churchcenter.com signal
- Platform Squarespace -> matches platform_detect.py output, new_build_track consistent
- Core "$6,500, live in 4 weeks" -> matches business-overview.md exactly
- Landmark Church proof ("29.5%... zero paid spend") -> matches
  knowledge/case-studies/landmark-church.md verbatim, track new_build matches this lead's
  track, used once
- research_arm: deep, facts drawn from score_notes plus pagespeed_check.py (new research
  per the deep arm)
- voice_check.py: pass
- word counts: email_1 77, email_2 52, email_3 37 - all within band
- cohesion: three angles (load speed+Christmas urgency / Core pricing / closer), proof
  used once, no contradictions
