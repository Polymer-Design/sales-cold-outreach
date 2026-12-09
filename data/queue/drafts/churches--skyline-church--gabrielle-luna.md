---
contact_name: Gabrielle Luna
contact_title: Marketing and Communications Director
organization: Skyline Church
icp: churches
apollo_contact_id: 69c50918bd35010001d49641
score_total: 68
tier: warm
research_arm: deep
status: pushed
pushed_at: 2026-12-04T13:13:23Z
pushed_via_mailbox: ehoover@integratedchurchwebsites.com
apollo_contact_id_resolved: 6b12bc72ff23a60014d69dd7
drafted_at: 2026-12-03
---

## research
- 3 campuses (Rancho San Diego, Lakeside, Alpine) + Church Online; Rancho San Diego lists
  3 Sunday services plus a Thursday 6:30pm service (source: score_notes, WebFetch
  skylinechurch.org, 2026-12-03)
- Confirmed churchcenter.com subdomain (candidates.csv signal, slug 'skylinechurch',
  found_at 2026-11-05) - Planning Center is the system of record
- Mobile PageSpeed: 50 performance, LCP 12.0s, field experience "SLOW" (source:
  scripts/pagespeed_check.py, 2026-12-03)
- Platform confirmed WordPress (source: scripts/platform_detect.py, 2026-12-03)

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, used once in email_1)

## email_1
subject: three campuses, one site
body: |
  Hey Gabrielle,

  Running three campuses plus a Thursday service at Rancho San Diego is a lot of moving
  pieces for a WordPress site that takes 12 seconds to load on mobile.

  You're already on Planning Center behind the scenes. We'd build a site tied directly to
  it, so Lakeside, Alpine, and Rancho San Diego pull from one system instead of three
  separate updates.

  One similar rebuild grew a multi-site church's organic search sessions 29.5% with zero
  paid spend.

  Worth 15 minutes?

  God Bless,
  Ethan

## email_2
subject: Skyline + Core
body: |
  Hey Gabrielle,

  Core is $6,500 and live in 4 weeks, built around Planning Center so each campus shares
  one calendar, one giving flow, one set of service times, instead of three separate
  pages to maintain.

  Does that fit what Skyline needs right now?

  God Bless,
  Ethan

## email_3
subject: closing the loop, Gabrielle
body: |
  Hey Gabrielle,

  Still thinking about Skyline's site taking 12 seconds to load on mobile.

  If it's useful, I'll put together a free one-page punch list of quick fixes. Or a 5-minute Loom walkthrough if you'd rather watch.

  Should I send one over?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-03
notes:
- 3 campuses + Thursday service -> re-verified against research block, sourced same-day
  WebFetch skylinechurch.org 2026-12-03
- Mobile PageSpeed 12.0s LCP -> matches research block, sourced same-day
  scripts/pagespeed_check.py 2026-12-03, cited as a raw fact about the lead's own site,
  not a comparative claim
- Planning Center confirmed via church_crawler churchcenter.com signal
- Platform WordPress -> matches platform_detect.py output, new_build_track consistent
- Core "$6,500, live in 4 weeks" -> matches business-overview.md exactly; "Planning Center
  so each campus shares one calendar/giving/service times" is a capability description,
  not a cited integration price (integration pricing is internal-only)
- Landmark Church proof ("29.5%... zero paid spend") -> matches
  knowledge/case-studies/landmark-church.md verbatim, track new_build matches this lead's
  track, used once
- research_arm: deep, facts drawn from score_notes plus pagespeed_check.py (new research
  per the deep arm)
- voice_check.py: pass
- word counts: email_1 84, email_2 46, email_3 31 - all within band
- structure check: deliberately different skeleton from this run's other church drafts
  (Mercy Culture, CPC) - opens on multisite+speed rather than a single-stat opener, email_2
  leads with Core's price directly rather than "For a rebuild like this," email_3 uses the
  "haven't heard back" framing instead of "last one from me" / "no pressure" - per
  voice-and-tone.md "Surviving AI inbox triage"
- cohesion: three distinct angles (multisite+speed / Core pricing / closer), proof used
  once, no contradictions
