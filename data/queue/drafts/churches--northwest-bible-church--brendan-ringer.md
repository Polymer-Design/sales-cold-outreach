---
contact_name: Brendan Ringer
contact_title: Creative Director
organization: Northwest Bible Church
icp: churches
apollo_contact_id: 6a793b632ba7a60001a95238
score_total: 61
tier: warm
research_arm: light
status: pushed
drafted_at: 2026-12-09
pushed_at: 2026-12-09
pushed_via_mailbox: ehoover@integratedchurchwebsites.com
---

## research
- research_arm: light per EXP-001 - no new searches run for drafting; facts below are reused from lead-scoring's score_notes only.
- Newsletter form shows "Oops! Something went wrong while submitting the form." (source: score_notes, WebFetch nwbible.org, 2026-12-07)
- Confirmed nwbible.churchcenter.com subdomain - Planning Center (source: score_notes, church_crawler signal)
- platform_detect.py: webflow -> subscription_track (source: score_notes)
- Current Christmas-season service content live on the site as of scoring (source: score_notes, 2026-12-07)

## proof_used
- knowledge/business-overview.md (monthly plan section - plain capability statement, no subscription-track case study exists yet)

## email_1
subject: the broken newsletter form
body: |
  Hey Brendan,

  Northwest's newsletter form is throwing "Oops! Something went wrong" right now, on the same Webflow site that sits next to your Planning Center pages at nwbible.churchcenter.com.

  We run an ongoing plan for churches already on Webflow, a dedicated team that catches and fixes things like this before they sit broken through the holidays.

  Worth 15 minutes to talk through it?

  God Bless,
  Ethan

## email_2
subject: christmas week traffic
body: |
  Hey Brendan,

  Following up ahead of the holidays. Christmas week is usually a church's highest-traffic stretch online, and it's not the week you want a broken form costing you sign-ups.

  Our Grow plan covers fixes and small updates like this on an ongoing basis, not a one-off fix.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note on this
body: |
  Hey Brendan,

  Last note on this one. If the site's not top of mind right now, no worries at all.

  If it is, happy to walk through what an ongoing plan looks like for a church already on Webflow. 15 minutes, no pressure.

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-09
notes:
- Newsletter form error text, Webflow platform, nwbible.churchcenter.com subdomain -> all reused verbatim from this lead's own score_notes (2026-12-07), no new search run per research_arm: light
- Grow plan description -> matches knowledge/business-overview.md monthly-plans section, no specific price cited, no subscription-track case study borrowed (none exists yet)
- Track consistency: subscription_track, plain capability statement only, no new_build case-study numbers borrowed
- voice_check.py: passed, 0 exit code
- Word counts: e1 ~68, e2 ~55, e3 ~45 - all within band, escalating brevity
- Sign-off "God Bless," + "Ethan" matches churches ICP convention
