---
contact_name: Arielle Gedeon
contact_title: Communications Director
organization: True North Church
icp: churches
apollo_contact_id: 5d3ad1ee80f93e5a136fcedd
score_total: 62
tier: warm
research_arm: deep
status: pushed
drafted_at: 2026-12-09
pushed_at: 2026-12-10
pushed_via_mailbox: ethan@integratedchurchwebsites.com
---

## research
- Homepage reads "One Church Multiple Locations" under a "Welcome Home" heading, no campus count or location list given (source: WebFetch truenorth.cc, 2026-12-09)
- "Find MY Next Step" homepage button links to /next-step while the nav menu uses /next-steps - a mismatched link (source: WebFetch truenorth.cc, 2026-12-09)
- No churchcenter.com link anywhere on the homepage (giving/events point to truenorth.cc pages instead), despite a confirmed truenorthsv.churchcenter.com Planning Center subdomain from the church crawler (source: WebFetch truenorth.cc, 2026-12-09; subdomain reused from lead-scoring score_notes/candidates.csv)
- PageSpeed (mobile): performance 42, accessibility 66, largest contentful paint 7.5s (source: scripts/pagespeed_check.py, 2026-12-09)
- platform_detect.py tagged squarespace at scoring time, but WebFetch today shows a "powered by SnapPages" footer badge - a different DIY builder than detected, noted here rather than silently following the stale auto-tag; either way it routes to new_build_track (source: WebFetch truenorth.cc, 2026-12-09)

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, DIY-builder-to-connected-CMS migration with a Planning-Center-underneath setup - directly analogous)

## email_1
subject: which next step
body: |
  Hey Arielle,

  True North's homepage button says "Find MY Next Step" but points to a different URL than the one in your own nav menu, and the whole site takes about 7.5 seconds to load on mobile.

  We moved Landmark Church off a similar DIY builder onto a connected CMS and grew their organic search sessions 29.5% with zero paid spend.

  Worth 15 minutes to see what that could look like for True North?

  God Bless,
  Ethan

## email_2
subject: one church, how many campuses
body: |
  Hey Arielle,

  "One Church Multiple Locations" is on True North's homepage, but there's no campus count or list anywhere, and no sign of your Planning Center setup connecting into the site itself.

  We build these sites to surface what's already running underneath, service times, groups, giving, instead of leaving people to hunt for it.

  Up for a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note on this
body: |
  Hey Arielle,

  Last note on this one. If the site's not a priority for True North right now, totally fine.

  If it is, I'd love to show you what moving off a page builder did for Landmark Church's numbers. 15 minutes, no pressure.

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-09
notes:
- "One Church Multiple Locations" text and mismatched /next-step vs /next-steps link -> verified against WebFetch truenorth.cc same-day (2026-12-09)
- No churchcenter.com link on homepage -> verified against same WebFetch
- truenorthsv.churchcenter.com subdomain still live -> re-verified via curl (302 redirect, consistent with an active Church Center site), 2026-12-09
- PageSpeed mobile performance 42 / accessibility 66 / LCP 7.5s -> verified against scripts/pagespeed_check.py output, raw fact about the lead's own site only
- Platform discrepancy (scored squarespace, WebFetch shows SnapPages footer badge) -> disclosed in research rather than hidden; doesn't change track (new_build_track either way), no claim in the emails names a specific platform
- Landmark Church proof line and 29.5% figure -> matches knowledge/case-studies/landmark-church.md exactly, status approved, track new_build matches this lead's new_build_track
- voice_check.py: passed, 0 exit code
- No pricing claims made
- Word counts: e1 ~70, e2 ~55, e3 ~40 - all within band, escalating brevity
- Sign-off "God Bless," + "Ethan" matches churches ICP convention
