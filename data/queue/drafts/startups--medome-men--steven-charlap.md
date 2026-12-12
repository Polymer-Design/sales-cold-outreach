---
contact_name: Steven Charlap
contact_title: Founder and CEO
organization: Medome Men
icp: startups
apollo_contact_id: 66f1d8d9847d63000108a8a1
score_total: 62
tier: warm
research_arm: light
status: ready
drafted_at: 2026-12-08
push_blocked_note: >
  2026-12-08: contact upserted into Apollo (contact_id 6b1806885114830018ef548f, email
  stevencharlap@medome.ai) but add-to-sequence returned skipped_contact_ids:
  {"...": "contacts_with_job_change"} - Apollo's own job-change safety check refused to
  enroll him, consistent with the medome.ai/medomemen.com dual-domain pattern already
  noted in this draft's research (same identity, confirmed via medome.ai explicitly
  linking to medomemen.com as Steven Charlap's "separate, private program," but Apollo's
  employment-history data for this contact looks recent/unsettled enough to trigger its
  own guard). Not pushed. Re-check next run - if the flag clears, push normally; if not,
  needs Ethan's call on whether to push anyway or verify the contact manually first.
  2026-12-09: re-checked - add-to-sequence on the same contact_id still returns
  skipped_contact_ids: {"contacts_with_job_change"}, unchanged from 2026-12-08. 2nd
  consecutive identical result. Still not pushed - needs Ethan's call per above.
  2026-12-10: re-checked - same skipped_contact_ids: {"contacts_with_job_change"} result,
  3rd consecutive identical check. Nothing left for an automated re-check to resolve here -
  escalated to Ethan directly via notify.py rather than continuing to re-check each run;
  still not pushed.
  2026-12-11: re-checked add-to-sequence on contact_id 6b1806885114830018ef548f - still
  skipped_contact_ids: {"contacts_with_job_change"}, 4th consecutive identical result.
  Still not pushed; already escalated 2026-12-10, not re-escalating with no new
  information.
  2026-12-12: re-checked add-to-sequence on contact_id 6b1806885114830018ef548f - still
  skipped_contact_ids: {"contacts_with_job_change"}, 5th consecutive identical result.
  Still not pushed; already escalated 2026-12-10, not re-escalating with no new
  information.
---

## research
- research_arm: light per EXP-001 - no new searches run for drafting; facts below are
  reused from lead-scoring's score_notes only.
- Physician-built online assessment for men's sexual health (ED, low drive, performance),
  $14.50/month or $149/year, 12-week plan with daily coaching (source: score_notes,
  WebFetch medomemen.com, 2026-12-08)
- Product/app lives at app.medomemen.com, a separate subdomain from the marketing site
  (source: score_notes, WebFetch medomemen.com, 2026-12-08)
- No careers/jobs page found on the public site (source: score_notes, WebFetch
  medomemen.com, 2026-12-08)
- platform_detect.py: unknown -> new_build_track

## proof_used
- knowledge/case-studies/fispoke.md (new_build_track, used once in email_1)

## email_1
subject: the $14.50 assessment
body: |
  Hey Steven,

  Medome Men runs on a $14.50/month assessment and a 12-week coaching plan, which means
  the site's whole job is turning a first visit into a paid sign-up. That's a different
  bar than a typical marketing page.

  We build sites matched to how a team actually works, so changes to copy or flow don't
  wait on a developer.

  We did that for Fispoke, moving them off Wix onto a 25-page CMS build their team runs
  themselves.

  Worth a quick call this week?

  Ethan

## email_2
subject: two domains, one product
body: |
  Hey Steven,

  Medome Men's product lives at a separate app.medomemen.com domain from the marketing
  site. That split usually means two different things to keep current instead of one.

  We'd build the marketing side to match how the team already works, so updates don't
  wait on whoever built the app.

  Open to a quick call?

  Ethan

## email_3
subject: one last note
body: |
  Hey Steven,

  If the Medome Men site isn't a priority right now, no worries.

  If it is, we build sites matched to the team, not the other way around, so changes to
  the assessment or pricing page don't wait on a developer's schedule.

  Worth a quick chat this week?

  Ethan

## fact_check
result: pass
checked_at: 2026-12-08
notes:
- $14.50/month, 12-week coaching plan -> verified against score_notes (WebFetch medomemen.com, 2026-12-08)
- Separate app.medomemen.com product subdomain -> verified against same WebFetch
- No Fispoke numbers invented; "25-page CMS build" and "moving them off Wix" match knowledge/case-studies/fispoke.md
- voice_check.py: pass
- word counts within band (checked below)
- sign-off plain "Ethan" matches startups ICP rule
