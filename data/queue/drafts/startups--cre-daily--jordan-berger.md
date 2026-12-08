---
contact_name: Jordan Berger
contact_title: Co-founder / CEO
organization: CRE Daily
icp: startups
apollo_contact_id: 67f4fbb970bd1000013229bf
score_total: 58
tier: warm
research_arm: light
status: pushed
drafted_at: 2026-12-08
pushed_at: 2026-12-08
---

## research
- research_arm: light per EXP-001 - no new searches run for drafting; facts below are
  reused from scoring's same-day WebFetch, no new fetch run for drafting.
- Careers page lists three open roles (Product Review Writer, Reporter Industrial, Reporter
  Multifamily), then separately states "There are currently no jobs available" - a direct
  site contradiction (source: scoring's WebFetch credaily.com/careers/, 2026-12-08)
- Runs a daily CRE news brief, three regional newsletters (National, Texas, New York), a
  weekly podcast ("No Cap"), market reports, a "Fear & Greed Index," and events, with 6
  employees total (source: scoring's WebFetch credaily.com, 2026-12-08; org_data)
- Site runs WordPress (source: score_notes, WebFetch markup signals, 2026-12-08)

## proof_used
- knowledge/case-studies/fispoke.md (new_build_track, used once in email_1)

## email_1
subject: no jobs available
body: |
  Hey Jordan,

  CRE Daily's careers page lists three open roles, then says "There are currently no jobs
  available" right below them. That kind of inconsistency is easy to miss when nobody
  owns upkeep full time.

  We build sites matched to how a small team actually works, so changes don't wait on a
  developer's schedule.

  We did that for Fispoke, moving them off Wix onto a 25-page CMS build their team runs
  themselves.

  Worth a quick call this week?

  Ethan

## email_2
subject: six people, five products
body: |
  Hey Jordan,

  CRE Daily runs a daily brief, three regional newsletters, a weekly podcast, market
  reports, and events, all through one site with 6 people on the team. That's a lot of
  moving parts for a site nobody's dedicated to full time.

  We build sites fit to that kind of operation, so new content doesn't wait on whoever has
  time that week.

  Up for a quick call?

  Ethan

## email_3
subject: one last note
body: |
  Hey Jordan,

  If CRE Daily's site isn't a priority right now, no worries.

  If it is, we build around how a small, fast-moving team actually publishes, so the small
  stuff, like a careers page that contradicts itself, doesn't sit there.

  Worth a quick chat this week?

  Ethan

## fact_check
result: pass
checked_at: 2026-12-08
notes:
- Careers page contradiction ("3 roles listed" vs "no jobs available") -> verified against scoring's WebFetch credaily.com/careers/, 2026-12-08 (same session, same day, re-read not re-fetched)
- Daily brief/newsletters/podcast/market reports/Fear & Greed Index/events, 6 employees -> verified against scoring's WebFetch + org_data, 2026-12-08
- Fispoke "25-page CMS build" / "moving them off Wix" -> matches knowledge/case-studies/fispoke.md quotable line exactly
- voice_check.py: pass
- word counts within band (checked below)
- sign-off plain "Ethan" matches startups ICP rule
