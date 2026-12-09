---
contact_name: Bev Hollingshead
contact_title: Women's Discipleship & Communications Director
organization: Riverside Church
icp: churches
apollo_contact_id: 66f109049762040001944aef
score_total: 67
tier: warm
research_arm: deep
status: pushed
pushed_at: 2026-12-04T13:31:00Z
pushed_via_mailbox: ethan@integratedchurchwebsites.com
apollo_contact_id_resolved: 6b12c09391230800143f2ad4
drafted_at: 2026-12-04
---

## research
- Homepage (WebFetch riversidechurch.org, 2026-12-04) credits "SnapPages Website Builder" in
  the footer - the actual website platform, separate from the earlier platform_detect tag.
  Subsplash only appears via app-store links (subsplashconsulting, utm_source=subsplash) for
  their mobile app, not as the website host.
- The "411" nav link routes to a separate Church Center events page rather than anything on
  the main site - events/groups live on a third, disconnected system from the website and the
  app (source: same WebFetch).
- PageSpeed (scripts/pagespeed_check.py, 2026-12-04, mobile): accessibility 67/100,
  performance 72/100 - several images lack alt text per the same WebFetch pass.
- 3 in-person services (8:30/10:00/11:30) plus 2 online (10:00/11:30), single campus,
  Fort Myers FL (source: WebFetch, matches score_notes).

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, used once in email_1)

## email_1
subject: three places, one church
body: |
  Hey Bev,

  Riverside's events live on a separate Church Center page, the app runs on Subsplash, and
  the main site is on something else entirely - three different places for one church.

  We'd build one site that pulls Planning Center's events and groups directly in, so people
  stop bouncing between apps to find out what's happening Sunday.

  One similar move off a disconnected setup grew a church's organic search sessions 29.5%
  with zero paid spend.

  Worth 15 minutes?

  God Bless,
  Ethan

## email_2
subject: the alt text gap
body: |
  Hey Bev,

  Riverside's homepage scores 67/100 on accessibility checks, with several images missing
  alt text - a real barrier for members using screen readers.

  We'd rebuild it mobile-first with a real CMS, so your team can fix things like that
  without waiting on a developer.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note, riverside
body: |
  Hey Bev,

  Still thinking about Riverside's events, app, and site living in three different places.

  Happy to record a free 5-minute Loom walking through your homepage, or send a one-page punch list. Either one's yours to keep.

  Want one?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-04
notes:
- "three places" claim (Church Center, Subsplash app, SnapPages site) -> verified against WebFetch riversidechurch.org, 2026-12-04
- accessibility 67/100 -> verified against scripts/pagespeed_check.py, 2026-12-04
- Landmark Church 29.5% organic search / zero paid spend -> verified against knowledge/case-studies/landmark-church.md, status: approved
- track/proof consistency: new_build_track lead, new_build-tagged case study - consistent
- no pricing cited, no PENDING knowledge cited
- voice_check.py: pass; word counts 81/55/43, within band
