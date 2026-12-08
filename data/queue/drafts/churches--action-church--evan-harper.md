---
contact_name: Evan Harper
contact_title: Creative Director
organization: Action Church
icp: churches
apollo_contact_id: 63186f04bf06c500014644b1
score_total: 68
tier: warm
research_arm: deep
status: pushed
drafted_at: 2026-12-08
pushed_at: 2026-12-08
---

## research
- Christmas campaign banner headline reads "Christmas IsBetter together," missing a space
  (source: WebFetch theactionchurch.com, 2026-12-08)
- Footer reads "Made with in Orlando, FL," missing a word; homepage slider leaves stray
  text "Previous slideNext slide" (source: WebFetch theactionchurch.com, 2026-12-08)
- Five campuses (Winter Park, Oviedo, Sanford, Winter Springs, Heathrow), Spanish
  translation at every service (source: score_notes, WebFetch theactionchurch.com,
  2026-12-07)
- Confirmed theactionchurch.churchcenter.com subdomain (church_crawler signal) - Planning
  Center is the system of record (source: score_notes)
- platform_detect.py: wordpress -> new_build_track

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, used once in email_1)

## email_1
subject: christmas isbetter together
body: |
  Hey Evan,

  Action Church's Christmas banner reads "Christmas IsBetter together," missing a space,
  right at the top of the homepage during your biggest push of the year.

  We build sites that catch that kind of thing before it goes live, tied directly to
  Church Center across all five campuses.

  We did that for Landmark Church and grew organic search sessions 29.5% with zero paid
  spend.

  Worth 15 minutes?

  God Bless,
  Ethan

## email_2
subject: made with in orlando
body: |
  Hey Evan,

  Action Church's footer reads "Made with in Orlando, FL," missing a word, and the
  homepage slider leaves stray text behind: "Previous slideNext slide." Small things, but
  they add up across five campuses and Spanish translation at every service.

  A build tied to Church Center catches that kind of drift automatically.

  Up for a quick call?

  God Bless,
  Ethan

## email_3
subject: one last note
body: |
  Hey Evan,

  If cleaning up Action Church's site isn't a priority right now, no worries at all.

  If it is, we'd tie it to the Planning Center setup already running across all five
  campuses, so the small stuff, like a missing space in a Christmas banner, doesn't make
  it live.

  Open to chatting if the timing's right?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-08
notes:
- "Christmas IsBetter together" missing space -> verified against WebFetch theactionchurch.com, 2026-12-08
- "Made with in Orlando, FL" missing word + "Previous slideNext slide" stray text -> verified against same WebFetch
- Five campuses + Spanish translation at every service -> verified against score_notes and same WebFetch
- Planning Center / churchcenter.com subdomain -> verified against score_notes church_crawler signal
- Landmark Church proof "29.5%" organic search sessions -> matches knowledge/case-studies/landmark-church.md exactly, track new_build matches this lead's new_build_track
- voice_check.py: pass
- word counts within band (checked below)
- sign-off "God Bless,/ Ethan" matches churches ICP rule
