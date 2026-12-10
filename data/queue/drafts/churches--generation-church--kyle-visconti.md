---
contact_name: Kyle Visconti
contact_title: Executive Pastor
organization: Generation Church
icp: churches
apollo_contact_id: 6b0770f46b40fe00010b0afa
score_total: 71
tier: warm
research_arm: deep
status: pushed
drafted_at: 2026-12-10
pushed_at: 2026-12-10
pushed_via_mailbox: ehoover@integratedchurchwebsites.com
---

## research
- Confirmed multisite: four campuses, Mesa, Ahwatukee, Fountain Hills, and Queen Creek (source: WebFetch generation.church, 2026-12-10)
- Homepage still shows an undated "Join us this Easter weekend" banner in December (source: WebFetch generation.church, 2026-12-10)
- platform_detect.py: subsplash -> new_build_track, with the Subsplash-specific angle (already has budget/sophistication via the app, not a generic DIY-builder complaint) (source: score_notes, 2026-12-10)
- Confirmed churchcenter_subdomain (candidates.csv signal) - Planning Center is the system of record (source: score_notes)

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, also a Subsplash-to-connected-CMS migration - a direct platform match, not just an analogy)
- knowledge/pagespeed-benchmark.md (status: approved - desktop LCP comparison in email 2)

## email_1
subject: the easter banner in december
body: |
  Hey Kyle,

  Generation Church's app covers four campuses well, Mesa, Ahwatukee, Fountain Hills, and Queen Creek, but the homepage still shows an undated "Join us this Easter weekend" banner in December.

  We moved Landmark Church off Subsplash onto a connected CMS, kept Planning Center as the system of record underneath, and grew their organic search sessions 29.5% with zero paid spend.

  Worth 15 minutes to see what that'd look like for Generation?

  God Bless,
  Ethan

## email_2
subject: four campuses, one page
body: |
  Hey Kyle,

  Four campuses usually means four sets of service times, calendars, and staff bios to keep current, easy for a homepage to fall behind on even with a solid app underneath.

  A church site we built loads in 0.9s on desktop, per our own benchmark, and keeps every campus's info in one connected place instead of a static template.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note on this
body: |
  Hey Kyle,

  Last note on this one. If the website isn't a priority for Generation right now, I get it completely.

  Happy to send a free 5-minute Loom walking through the homepage, or a one-page punch list. Either one's yours to keep.

  Want one?

  God Bless,
  Ethan

## fact_check
result: pass
checked_at: 2026-12-10
notes:
- Four campuses (Mesa, Ahwatukee, Fountain Hills, Queen Creek) -> verified against WebFetch generation.church (2026-12-10)
- Undated "Join us this Easter weekend" banner live in December -> verified against WebFetch generation.church (2026-12-10)
- Subsplash platform, Subsplash-specific angle used (not the generic DIY-builder complaint) -> verified against platform_detect.py output and the lead-scoring skill's Subsplash nuance note
- Landmark Church proof: Subsplash-to-connected-CMS migration, Planning Center retained, 29.5% organic search growth, zero paid spend -> matches knowledge/case-studies/landmark-church.md verbatim-compatible, status approved, track new_build matches this lead's track; this is a direct platform match (Landmark also moved off Subsplash), not an analogy
- coastalcc.org 0.9s desktop LCP -> matches knowledge/pagespeed-benchmark.md (status: approved), comparative claim allowed, like-for-like desktop number, church referred to by domain only per Step 2 rotation rule
- No pricing claims made
- Word counts: e1 75, e2 70, e3 47 - all within band
- voice_check.py: passed, 0 exit code
- Sign-off "God Bless," + "Ethan" matches churches ICP convention
