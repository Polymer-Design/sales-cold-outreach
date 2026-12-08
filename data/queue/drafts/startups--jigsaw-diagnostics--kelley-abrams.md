---
contact_name: Kelley Abrams
contact_title: Chief Operating Officer/Co-founder
organization: Jigsaw Diagnostics
icp: startups
apollo_contact_id: 606d43e6f9b45800016b6d9f
score_total: 72
tier: warm
research_arm: deep
status: pushed
drafted_at: 2026-12-08
pushed_at: 2026-12-08
---

## research
- Footer reads "Copyright © Jigsaw Diagnostics 2025," a year stale as of this run (source:
  score_notes, WebFetch jigsaw-dx.com, 2026-12-08)
- Site assets served from cdn.prod.website-files.com -> confirmed Webflow (source:
  score_notes, WebFetch jigsaw-dx.com, 2026-12-08)
- Pediatric autism/ADHD psychological evaluation company, video-based; separate screener
  app lives at app.jigsaw-dx.com, apart from the main marketing site (source: score_notes,
  WebFetch jigsaw-dx.com, 2026-12-08)
- No careers/jobs page found on the public site (source: score_notes, WebFetch
  jigsaw-dx.com, 2026-12-08)
- platform_detect.py: webflow (confirmed via asset host) -> subscription_track

## proof_used
- knowledge/business-overview.md#monthly-plans (plain capability statement - no
  subscription-track case study exists yet per knowledge/case-studies/README.md, so no
  case study cited; Grow plan price cited from the approved November 2026 pricing section)

## email_1
subject: the 2025 footer
body: |
  Hey Kelley,

  Jigsaw's site footer still reads "Copyright (c) Jigsaw Diagnostics 2025," a year behind
  now. Small thing, but it's the kind of thing that sits once a site isn't actively
  maintained.

  You're already on Webflow, so this isn't a rebuild. Grow keeps a dedicated team on small
  fixes and new pages as you need them, for $1,000/month.

  Worth 15 minutes to see if it's a fit?

  Ethan

## email_2
subject: two sites, one team
body: |
  Hey Kelley,

  Jigsaw's screener lives on its own subdomain, separate from the main site. Keeping both
  current usually falls to whoever's free that week, not a dedicated owner.

  That's what Grow is built for: a team already set up on your Webflow site, so changes
  don't wait on bandwidth.

  Up for a quick call?

  Ethan

## email_3
subject: one last note
body: |
  Hey Kelley,

  If keeping Jigsaw's site current isn't a priority right now, no worries.

  If it is, Grow is $1,000/month with a team already set up on your Webflow site, no
  rebuild needed.

  Open to chatting this week?

  Ethan

## fact_check
result: pass
checked_at: 2026-12-08
notes:
- Stale "2025" footer copyright -> verified against WebFetch jigsaw-dx.com same-day (2026-12-08), same source as score_notes
- Webflow platform (cdn.prod.website-files.com asset host) -> verified against same WebFetch, matches scored platform/track
- Screener app on separate subdomain (app.jigsaw-dx.com) -> verified against same WebFetch
- Grow plan price "$1,000/month" -> matches knowledge/business-overview.md Monthly plans table exactly; no case study cited (none approved for subscription_track yet)
- voice_check.py: pass
- word counts within band (checked below)
- sign-off plain "Ethan" matches startups ICP rule, no "God Bless"
