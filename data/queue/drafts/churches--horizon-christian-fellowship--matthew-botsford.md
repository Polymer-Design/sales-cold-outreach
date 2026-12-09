---
contact_name: Matthew Botsford
contact_title: Creative Director
organization: Horizon Christian Fellowship
icp: churches
apollo_contact_id: 65337e264aeaef0001ac7dc0
score_total: 65
tier: warm
research_arm: light
status: pushed
pushed_at: 2026-12-01T05:07:42Z
drafted_at: 2026-11-30
---

## fact_check
result: pass
checked_at: 2026-11-30
notes:
- 3 weekly services / livestream claim -> verified against WebFetch horizon.org 2026-11-30 (re-fetched, same day)
- Planning Center / horizonnc.churchcenter.com -> verified against same WebFetch, links point to that subdomain for Life Groups/sign-ups/contact
- Squarespace platform -> verified against scripts/platform_detect.py output 2026-11-30
- "organic search grew 29.5% with no paid spend" and "59 sessions to 2,799" -> verified verbatim-compatible against knowledge/case-studies/landmark-church.md Results, status: approved
- No Subsplash-specific claims made (Horizon is on Squarespace, not Subsplash) - framing kept to Planning Center integration + CMS scale, which generalizes
- Track consistency: new_build_track lead, landmark-church.md tagged track: new_build - consistent
- voice_check.py: passed, 0 exit code
- No booking link in any email; one CTA each; "God Bless," + "Ethan" sign-off matches churches convention
- Word counts: e1 73, e2 52, e3 39 - all within band

## research
- 3 weekly services (Sat 6pm, Sun 9am/11am), all livestreamed, single campus (6365 El Apajo, Rancho Santa Fe CA) (source: WebFetch horizon.org, 2026-11-30)
- Confirmed horizonnc.churchcenter.com for Life Groups, sign-ups, and a contact form (source: WebFetch horizon.org, 2026-11-30)
- platform_detect.py: horizon.org -> Squarespace (source: scripts/platform_detect.py, 2026-11-30)
- org_data: 96 employees, largest staff in this batch (source: Apollo org_data, scored 2026-11-30)

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track - Planning Center integration + CMS-scale proof; Subsplash-specific framing not used since Horizon runs Squarespace, not Subsplash)

## email_1
subject: outgrowing squarespace
body: |
  Hey Matthew,

  Three livestreamed services a week and a staff near 100, run through a Squarespace site built for something much smaller.

  Planning Center already handles sign-ups and groups behind the scenes. We build sites that surface that directly instead of sending people to a separate Church Center page, the same move that grew Landmark Church's organic search 29.5% with no paid spend.

  Worth 15 minutes to talk through what that'd look like for Horizon?

  God Bless,
  Ethan

## email_2
subject: who can actually edit it
body: |
  Hey Matthew,

  A Squarespace site usually means one or two people can comfortably make changes to it. A staff near 100 outgrows that fast.

  Landmark Church had the same bottleneck before a Webflow CMS migration, and their sermon-related traffic alone went from 59 sessions to 2,799 afterward.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note from me
body: |
  Hey Matthew,

  Still thinking about Horizon's Squarespace site running three livestreams a week.

  Happy to record a free 5-minute Loom walking through your homepage, or send a one-page punch list. Either one's yours to keep.

  Want one?

  God Bless,
  Ethan
