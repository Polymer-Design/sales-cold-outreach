---
contact_name: Ryan Harding
contact_title: Executive Pastor
organization: City Church
icp: churches
apollo_contact_id: 55d6f0e9f3e5bb769400165a
score_total: 88
tier: hot
research_arm: light
status: skipped
drafted_at: 2026-11-30
push_blocked_note: >
  2026-12-02: not pushed. Org record for citychurchmadison.org still matches (name "City
  Church", primary_domain citychurchmadison.org, Madison WI) and Ryan Harding's apollo id
  still resolves, but his current email is ryan@citychurchgnv.com - Gainesville, not
  Madison. A different contact at the same org id, Jeremy Young, does resolve cleanly on
  @citychurchmadison.org. "City Church" is a very common congregation name; this looks
  like either Ryan moved to an unrelated same-named church or an Apollo person/org mixup,
  not a safe match for Madison-specific research this draft was written against. Not
  pushed rather than risk sending Madison-specific copy to a Gainesville contact. Re-check
  on a future run; Jeremy Young (jyoung@citychurchmadison.org) is a live alternate at the
  actually-researched church if Ethan wants to redraft for him instead.
  2026-12-03: re-checked - same organization_id now returns 4 "Executive Pastor"/leadership
  contacts across 4 unrelated cities/domains: Ryan Harding (ryan@citychurchgnv.com,
  Gainesville FL), Jeremy Young (jyoung@citychurchmadison.org, but personal city listed as
  Murfreesboro TN - doesn't match Madison either), Jason Bellar (jason@citychurchcle.com,
  Cleveland OH), Sarah Hooley (sarah@forthecity.com, Fort Wayne IN). This is not a one-off
  mismatch - Apollo has merged several distinct, same-named "City Church" congregations
  into one organization_id, so no contact under this org_id can be trusted to match the
  Madison-specific research this draft was written against, including Jeremy Young
  (previously suggested as the safe alternate - his own city field doesn't match Madison
  either). Still not pushed. Recommend Ethan mark this skipped rather than keep re-checking
  - there's no contact left to safely redirect to without fresh, independent verification
  of who's actually Executive Pastor at citychurchmadison.org (Madison, WI) today.
  2026-12-04: re-checked via a fresh people-search on citychurchmadison.org - identical 4
  contacts/cities/domains as 2026-12-03, last_refreshed_at unchanged (no new Apollo data).
  Per this note's own 2026-12-03 recommendation, marking skipped rather than holding
  hot_approved indefinitely with no safe contact to push to. If Ethan verifies who's
  actually Executive Pastor at citychurchmadison.org independently, this can be redrafted
  from scratch against that contact.
---

## fact_check
result: pass
checked_at: 2026-11-30
notes:
- "Expansion Update" / building under construction claim -> verified against WebFetch citychurchmadison.org 2026-11-30 (re-fetched, same day, not stale)
- Planning Center confirmation -> verified against WebFetch citychurchonline.churchcenter.com 2026-11-30 (name/area-code match)
- Subsplash platform -> verified against scripts/platform_detect.py output 2026-11-30
- "organic search sessions grew 29.5% with zero paid spend" -> verified verbatim-compatible against knowledge/case-studies/landmark-church.md Results ("Organic search sessions +29.5%... with no paid spend"), status: approved
- Landmark Church migration details (Subsplash to Webflow, Planning Center kept as system of record) -> verified against landmark-church.md "What we built"
- Track consistency: new_build_track lead, landmark-church.md tagged track: new_build - consistent, no subscription numbers borrowed
- voice_check.py: passed, 0 exit code
- No booking link in any email; CTA is a single ask each time; sign-off "God Bless," + "Ethan" matches churches convention
- Word counts: e1 71, e2 78, e3 43 - all within band

## research
- Homepage banner: "Our building is under construction! Click here for details on parking, entering, and more," linking to an "Expansion Update" page (source: WebFetch citychurchmadison.org, 2026-11-30)
- citychurchonline.churchcenter.com confirmed as City Church's own Planning Center/Church Center page (page title/heading "City Church", 608-area-code phone matching Madison WI) (source: WebFetch citychurchonline.churchcenter.com, 2026-11-30)
- platform_detect.py: citychurchmadison.org -> Subsplash (source: scripts/platform_detect.py, 2026-11-30)
- 2 Sunday services (8:30am, 11am) plus a Tuesday 6:30pm prayer gathering, single Madison WI campus (source: WebFetch citychurchmadison.org, 2026-11-30)
- org_data: 73 employees, founded 2010 (source: Apollo org_data, scored 2026-11-30)

## proof_used
- knowledge/case-studies/landmark-church.md (new_build_track, Subsplash-to-Webflow migration with Planning Center kept as system of record - directly analogous situation)

## email_1
subject: the site behind the expansion
body: |
  Hey Ryan,

  City Church's "Expansion Update" page is doing a lot of work right now, and the Subsplash site around it still reads like a template, even though Planning Center is already running underneath.

  We moved Landmark Church off that exact same Subsplash-and-Planning-Center setup onto a connected Webflow build, and organic search sessions grew 29.5% with zero paid spend.

  Worth 15 minutes to see if the same move makes sense for City Church?

  God Bless,
  Ethan

## email_2
subject: three services, one site
body: |
  Hey Ryan,

  Following up on the expansion update page - a church running three services a week, two Sundays and a Tuesday night prayer gathering, usually needs a site that keeps pace with that, not just a list of times.

  We build the site around what a church already runs on, so Planning Center, giving, and groups actually show up on the page instead of living one tap away in a separate app.

  Open to a quick call this week?

  God Bless,
  Ethan

## email_3
subject: last note on this
body: |
  Hey Ryan,

  Last note on this one. If the website's not a priority while the expansion's underway, I get it completely.

  If it is, I'd still like to show you what moving off Subsplash did for Landmark Church's numbers. 15 minutes, no pressure either way.

  God Bless,
  Ethan
