---
contact_name: Terrance Johnson
contact_title: Executive Pastor
organization: Higher Dimension Church
icp: churches
apollo_contact_id: 64ecf886245f3b0001871dc3
score_total: 84
tier: hot
research_arm: deep
status: pushed
drafted_at: 2026-12-07
pushed_at: 2026-12-08
---

## research
- Two homepage sections still show literal unreplaced placeholder text "Lorem ipsum dolor
  sit amet, consectetur adipiscing elit" (source: score_notes, WebFetch higherd.net,
  2026-12-07)
- Events section under "What's Happening at HDC" reads "No items found" (source:
  score_notes, WebFetch higherd.net, 2026-12-07)
- Newsletter/contact form shows "Oops! Something went wrong while submitting the form";
  "Outreach" nav item links to "#" (source: score_notes, WebFetch higherd.net, 2026-12-07)
- Three locations: Houston, Katy, and Online, each with its own service times (source:
  score_notes, WebFetch higherd.net, 2026-12-07)
- Confirmed higherd.churchcenter.com subdomain (church_crawler signal) - Planning Center
  is the system of record (source: score_notes)
- platform_detect.py: webflow -> subscription_track

## proof_used
- knowledge/business-overview.md#monthly-plans (plain capability statement - no
  subscription-track case study exists yet per knowledge/case-studies/README.md, so no
  case study cited; Care plan price cited from the approved November 2026 pricing section)

## email_1
subject: the lorem ipsum text
body: |
  Hey Terrance,

  Two sections of Higher Dimension's homepage still show the placeholder text "Lorem ipsum
  dolor sit amet," and the events section under "What's Happening at HDC" reads "No items
  found." That's what greets anyone visiting Houston, Katy, or Online for the first time.

  Care handles exactly that kind of thing month to month, for $500, so it doesn't sit there
  waiting to be noticed.

  Worth 15 minutes to see if it's a fit?

  God Bless,
  Ethan

## email_2
subject: the form that doesn't work
body: |
  Hey Terrance,

  HDC's newsletter form still shows "Oops! Something went wrong while submitting the form,"
  and the Outreach link in the nav goes nowhere. Anyone trying to sign up or learn more
  hits a wall instead.

  Care's $500/month keeps small breaks like that fixed as they show up, across all three of
  your locations.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note, hdc
body: |
  Hey Terrance,

  Still thinking about the "Lorem ipsum" text on HDC's homepage.

  If it's useful, I'll put together a free one-page punch list of quick fixes. Or a 5-minute Loom walkthrough if you'd rather watch.

  Should I send one over?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-07
notes:
- Lorem ipsum placeholder text, "No items found" events section, form error text, dead
  Outreach link -> all verified this session's own WebFetch of higherd.net, 2026-12-07
- Houston/Katy/Online three-location structure -> matches same WebFetch
- Track/proof consistency: platform_detect returned webflow -> subscription_track; no case
  study cited (none exists for subscription_track yet), only
  knowledge/business-overview.md#monthly-plans - correct per Step 0
- Care $500/mo -> matches knowledge/business-overview.md exactly, cited alone (no build
  timeline attached, correct for a monthly plan)
- scripts/voice_check.py: pass
- word counts: email_1 74, email_2 61, email_3 37 - all within band
- cohesion: two distinct site-defect angles (placeholder text/empty events vs. broken
  form/dead link) plus closer, proof used once, no repeated claims; sentence construction
  varied from the 7 Hills Church draft (also subscription_track/Care) to avoid a repeated
  template fingerprint across same-angle leads
