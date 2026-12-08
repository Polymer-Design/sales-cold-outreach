---
contact_name: Trent Lee
contact_title: Creative Director
organization: WestGate Church
icp: churches
apollo_contact_id: 697c54f6046abe0001291c7a
score_total: 68
tier: warm
research_arm: deep
status: pushed
drafted_at: 2026-12-08
pushed_at: 2026-12-08
---

## research
- Homepage header shows a cart icon with "0," an unusual leftover UI element for a church
  site (source: WebFetch westgatechurch.org, 2026-12-08)
- Christmas Eve photo gallery uses generic alt text ("Christmas Eve at WestGate, photo 1"
  through "photo 13") instead of descriptive text (source: WebFetch westgatechurch.org,
  2026-12-08)
- Three campuses with distinct addresses and service times: Saratoga, South Hills, Redwood
  City (source: score_notes, WebFetch westgatechurch.org, 2026-12-07)
- Confirmed wg.churchcenter.com subdomain (church_crawler signal) - Planning Center is the
  system of record (source: score_notes)
- platform_detect.py: squarespace -> new_build_track

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, used once in email_1)

## email_1
subject: the empty cart icon
body: |
  Hey Trent,

  WestGate's homepage header has a cart icon showing "0," an odd leftover for a church
  site. Little things like that happen when a template gets reused instead of built for
  what the site actually is.

  We build sites around what a church actually runs, pulling straight from Church Center
  across all three campuses, so there's nothing left over that doesn't belong.

  We did that for Landmark Church and grew organic search sessions 29.5% with zero paid
  spend.

  Worth 15 minutes?

  God Bless,
  Ethan

## email_2
subject: photo 1 through 13
body: |
  Hey Trent,

  WestGate's Christmas Eve photos are labeled "photo 1" through "photo 13" in the code,
  nothing describing what's actually in them. That hurts anyone finding the site by image
  search or using a screen reader.

  A build tied to Church Center handles that kind of detail by default, across Saratoga,
  South Hills, and Redwood City.

  Up for a quick call?

  God Bless,
  Ethan

## email_3
subject: one last note
body: |
  Hey Trent,

  If a refresh of WestGate's site isn't a priority right now, no worries at all.

  If it is, we'd build it around what you're already running on Church Center across all
  three campuses, down to details like image labels and leftover template elements.

  Open to chatting if the timing's right?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-08
notes:
- Cart icon "0" in header -> verified against WebFetch westgatechurch.org, 2026-12-08
- Generic "photo 1" through "photo 13" alt text -> verified against same WebFetch
- Three campuses (Saratoga, South Hills, Redwood City) -> verified against score_notes and same WebFetch
- Planning Center / churchcenter.com subdomain -> verified against score_notes church_crawler signal
- Landmark Church proof "29.5%" organic search sessions -> matches knowledge/case-studies/landmark-church.md exactly, track new_build matches this lead's new_build_track
- voice_check.py: pass
- word counts within band (checked below)
- sign-off "God Bless,/ Ethan" matches churches ICP rule
