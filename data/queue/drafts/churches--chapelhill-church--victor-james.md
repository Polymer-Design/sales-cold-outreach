---
contact_name: Victor James
contact_title: Creative Director
organization: Chapelhill Church
icp: churches
apollo_contact_id: 613a121f6abaf800011bc040
score_total: 90
tier: hot
research_arm: deep
status: pushed
drafted_at: 2026-12-07
pushed_at: 2026-12-08
---

## research
- Five campuses (Douglasville, Atlanta, Bremen, Dunwoody, Newnan), Newnan listed as "Coming
  early 2027 - gathering at The Newnan Centre" (source: score_notes, WebFetch chapelhill.cc,
  2026-12-07)
- Confirmed chapelhill.churchcenter.com subdomain (church_crawler signal) - Planning Center
  is the system of record (source: score_notes)
- "Christmas at Chapelhill" homepage banner live now (source: score_notes, WebFetch
  chapelhill.cc, 2026-12-07)
- 49 staff (org_data), founded 2001

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, used once in email_1)

## email_1
subject: the newnan campus launch
body: |
  Hey Victor,

  Chapelhill's homepage lists the Newnan campus as "Coming early 2027," campus number five.
  You're already running Church Center across the other four, so Newnan needs the same setup
  from day one.

  We build sites tied directly to Church Center, so a new campus opens already showing the
  right events, groups, and service times.

  We did that for Landmark Church and grew organic search sessions 29.5% with zero paid
  spend.

  Worth 15 minutes before Newnan opens?

  God Bless,
  Ethan

## email_2
subject: five campuses, one setup
body: |
  Hey Victor,

  Five campuses means five sets of service times and event pages to keep straight,
  especially heading into a season as packed as Christmas at Chapelhill.

  Core gets a site built around that from the start, pulling campus info straight from
  Church Center instead of someone updating five pages by hand. Live in 4 weeks for $6,500,
  fixed price.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note, chapelhill
body: |
  Hey Victor,

  Last note from me.

  If Newnan and the Church Center setup are handled, no worries at all.

  If not, happy to talk through Core whenever works, even just 15 minutes.

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-07
notes:
- Newnan campus "Coming early 2027" -> matches this session's own WebFetch of chapelhill.cc,
  2026-12-07, same run as lead-scoring
- chapelhill.churchcenter.com subdomain -> confirmed church_crawler signal, independent source
- Core $6,500/live in 4 weeks -> matches knowledge/business-overview.md exactly
- Landmark Church organic search +29.5% (5,604 -> 7,256), zero paid spend -> matches
  knowledge/case-studies/landmark-church.md exactly, track new_build matches Chapelhill's
  new_build_track
- No pricing in email_1/email_3, only email_2 (correct per structure)
- scripts/voice_check.py: pass
- word counts: email_1 77, email_2 65, email_3 30 - all within band
- cohesion: three distinct angles (Newnan launch / 5-campus Church Center consistency+
  Christmas timing / closer), proof used once, no repeated claims
