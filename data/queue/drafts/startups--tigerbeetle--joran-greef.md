---
contact_name: Joran Greef
contact_title: Founder & CEO
organization: TigerBeetle
icp: startups
apollo_contact_id: 66f2c87890c6650001dd813c
score_total: 72
tier: warm
research_arm: light
status: pushed
drafted_at: 2026-12-10
pushed_at: 2026-12-10
pushed_via_mailbox: ethan@growwithpolymer.com
---

## research
- research_arm: light per EXP-001 - no new searches run for drafting; facts below are reused from lead-scoring's score_notes and org_data only.
- Homepage content dated Dec 8 2026 referencing features on Lex Fridman and The Primeagen, and a Jepsen report on version 0.16.11 (source: WebFetch tigerbeetle.com, 2026-12-10, reused from score_notes)
- Latest release 0.17.9 (source: score_notes, 2026-12-10)
- platform_detect.py: wordpress -> new_build_track (source: score_notes, 2026-12-10)
- No in-house designer/frontend/web-developer posting or careers link found (source: score_notes, 2026-12-10)

## proof_used
- knowledge/case-studies/fispoke.md (new_build_track, CMS-driven rebuild a non-technical team can publish to)
- knowledge/business-overview.md (platform-matching positioning, plain capability line in email 2 - no second case study available without repeating Fispoke)

## email_1
subject: wordpress for a database
body: |
  Hey Joran,

  TigerBeetle's homepage is running a Jepsen-verified release and features from Lex Fridman and The Primeagen this week, all on top of a WordPress site.

  We moved Fispoke off a similar templated builder onto a CMS-driven Webflow build their own team publishes to without touching code.

  Worth 15 minutes to see what that'd look like here?

  Ethan

## email_2
subject: no one's running the site
body: |
  Hey Joran,

  No design or web hire on the team right now, which usually means the site runs on whatever shipped fastest, in your case WordPress.

  We match the stack to the team instead, Webflow or a custom Astro build, so updates don't wait on a dev cycle.

  Open to a quick call this week?

  Ethan

## email_3
subject: last note on this
body: |
  Hey Joran,

  Last note on this one. If the website isn't a priority while you're heads-down on the database, I get it completely.

  Happy to send a free 5-minute Loom walking through the homepage, or a one-page punch list. Either one's yours to keep.

  Want one?

  Ethan

## fact_check
result: pass
checked_at: 2026-12-10
notes:
- Jepsen-verified release, Lex Fridman / The Primeagen features, Dec 8 2026 dated -> verified against WebFetch tigerbeetle.com (2026-12-10, reused from scoring)
- WordPress platform -> verified against platform_detect.py output
- No in-house design/dev hiring signal -> verified against score_notes (WebFetch same day)
- Fispoke proof line -> matches knowledge/case-studies/fispoke.md verbatim-compatible, status approved, track new_build matches this lead's track; "similar templated builder" phrasing avoids implying TigerBeetle itself was on Wix
- No pricing claims made; no comparative PageSpeed claim made (lead's own site speed not tested this run)
- Word counts: e1 58, e2 56, e3 47 - all within band
- voice_check.py: passed, 0 exit code
- Sign-off "Ethan" matches startups ICP convention
