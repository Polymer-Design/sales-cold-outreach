---
contact_name: Anna Upton
contact_title: Director of Communications
organization: Midtown Fellowship (Nashville)
icp: churches
apollo_contact_id: 57dadbc6a6da984a384f9adc
score_total: 83
tier: hot
research_arm: light
status: pushed
drafted_at: 2026-12-08
pushed_at: 2026-12-09
pushed_via_mailbox: ethan@integratedchurchwebsites.com
---

## research
- research_arm: light per EXP-001 - no new searches run for drafting; facts below are
  reused from lead-scoring's score_notes only.
- Homepage text reads "Our six congregations" directly above seven congregation cards
  (12 South, Crieve Hall, East Nashville, Granny White, Napier Kitchen Table, St. James,
  West Nashville) - St. James is missing from the footer list and the map (source:
  score_notes, WebFetch midtownfellowship.org, 2026-12-08)
- "Play Video" button links to "#"; a stray "No items found" placeholder appears on the
  homepage (source: score_notes, WebFetch midtownfellowship.org, 2026-12-08)
- Confirmed midtownfellowship.churchcenter.com subdomain (church_crawler signal) -
  Planning Center is the system of record (source: score_notes)
- platform_detect.py: unknown -> new_build_track

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, used once in email_1)

## email_1
subject: six congregations or seven
body: |
  Hey Anna,

  Midtown's homepage says "Our six congregations" right above seven congregation cards,
  with St. James missing from the footer and the map.

  You're already on Planning Center across all seven. We'd tie the site directly to it,
  so the congregation list and service times stay in sync on their own.

  We did that for Landmark Church and grew organic search sessions 29.5% with zero paid
  spend.

  Worth 15 minutes?

  God Bless,
  Ethan

## email_2
subject: the dead play button
body: |
  Hey Anna,

  The "Play Video" button on Midtown's homepage links to "#," and right above it there's
  a stray "No items found" placeholder. Small things, but they're the first thing a
  visitor hits.

  A site tied directly to Church Center catches that kind of drift automatically instead
  of waiting for someone to notice it.

  Up for a quick call this week?

  God Bless,
  Ethan

## email_3
subject: one last note
body: |
  Hey Anna,

  If cleaning up Midtown's site isn't a priority right now, no worries at all.

  If it is, we'd tie it directly to the Planning Center setup you've already got, so the
  congregation count, service times, and everything else stay accurate without a manual
  fix each time something changes.

  Open to chatting if the timing's right?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-08
notes:
- "Our six congregations" vs 7 cards, St. James missing from footer/map -> verified against WebFetch midtownfellowship.org same-day (2026-12-08), same source as score_notes
- Dead Play Video "#" link + stray "No items found" placeholder -> verified against same WebFetch
- Planning Center / churchcenter.com subdomain -> verified against candidates.csv church_crawler signal
- Landmark Church proof number "29.5%" organic search sessions -> matches knowledge/case-studies/landmark-church.md exactly, track new_build matches this lead's new_build_track
- voice_check.py: pass (no banned words/phrases/openers/em dashes)
- word counts: email_1 73, email_2 64, email_3 60 - all within band
- no pricing or PageSpeed claims made
- sign-off "God Bless,/ Ethan" matches churches ICP rule
