---
contact_name: Joey Winiecki
contact_title: Marketing Director
organization: Mercy Culture Church
icp: churches
apollo_contact_id: 609ae141df86ce00018cf952
score_total: 95
tier: hot
research_arm: light
status: pushed
drafted_at: 2026-12-03
pushed_at: 2026-12-08
---

## research
- research_arm: light per EXP-001 - no new searches run for drafting; facts below are
  reused from lead-scoring's score_notes only.
- 8 physical campuses (Fort Worth, East Fort Worth, Waco, Dallas, Austin, Orange County,
  Washington DC, San Antonio) plus an online campus, 10 total Sunday service times
  (source: score_notes, WebFetch mercyculture.com, 2026-12-03)
- Active capital campaign, "The D.C. Building," explicit $5,000,000 goal, alt text "going
  under contract: building price $5 million, 16,000 square feet," live "Give to the
  Building" CTA on the homepage (source: score_notes, WebFetch mercyculture.com, 2026-12-03)
- Confirmed churchcenter.com subdomain (church_crawler signal, slug 'mercyculture') -
  Planning Center is the system of record (source: score_notes)

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, used once in email_1)

## email_1
subject: the d.c. building page
body: |
  Hey Joey,

  Mercy Culture is running 8 campuses from Fort Worth to D.C., with a $5M building
  campaign live on the homepage right now.

  You're already on Planning Center behind the scenes. We'd build a site tied directly to
  it, so every campus and every D.C. building donor lands on something that matches the
  pace you're moving at.

  One similar rebuild grew a multi-site church's organic search sessions 29.5% with zero
  paid spend.

  Worth 15 minutes?

  God Bless,
  Ethan

## email_2
subject: 8 campuses, one system
body: |
  Hey Joey,

  Ten service times across 8 campuses means Planning Center has to stay consistent
  everywhere, which is exactly where a site that isn't built around it starts to crack.

  We'd build one site tied directly to Planning Center for every campus, so adding the
  next one doesn't mean rebuilding anything.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note, mercy culture
body: |
  Hey Joey,

  Still thinking about the $5M building campaign and 8 campuses sharing one homepage.

  Happy to record a free 5-minute Loom walking through your homepage, or send a one-page punch list. Either one's yours to keep.

  Want one?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-03
notes:
- "8 campuses from Fort Worth to D.C." and "$5M building campaign" -> re-verified against
  score_notes/research block, sourced same-day WebFetch mercyculture.com 2026-12-03
- Planning Center confirmed via church_crawler churchcenter.com signal (candidates.csv,
  slug 'mercyculture')
- Landmark Church proof ("29.5%... zero paid spend") -> matches
  knowledge/case-studies/landmark-church.md verbatim ("Organic search sessions +29.5%...
  with no paid spend"), track new_build_track matches this lead's track, used once
- No pricing cited
- research_arm: light correctly reused only score_notes/research facts, no new searches
- voice_check.py: pass
- word counts: email_1 79, email_2 61, email_3 35 - all within band
- cohesion: three distinct angles (building campaign+proof / multi-campus Planning Center
  consistency / closer), proof used once, no contradictions
