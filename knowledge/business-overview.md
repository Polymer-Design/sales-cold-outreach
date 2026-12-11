# Polymer — what we are allowed to say about ourselves

Facts agents may cite in outreach. If it's not here or in `knowledge/case-studies/`,
it doesn't go in an email. Items marked PENDING are not citable yet. Items marked
**Internal** never go in an email, PR, or any outward-facing text.

## The basics

- Polymer is a full-service design and web development studio, founded 2017, based in New Jersey.
- Website: hellopolymer.com — **live now**. ICP-specific solutions pages (churches,
  startups, etc.) are coming soon but not live yet - don't reference them as if they exist.
  Never send cold outreach from this domain — see `config/domains.yaml`.
- Founders: Ethan Hoover and Blair Hoover (brothers). Never "Tyler."
- Ethan personally takes every sales call booked from outreach.
- Positioning: build-first. We lead with the websites we build, around the rare combination
  of craft, speed, and cost. The monthly plan is an add-on for post-launch work, not the
  headline. Positioning line: "A fixed price. A live site in weeks. The same team to keep
  it growing."
- Core pitch line: "we build the systems growing teams run on."
- Stack: we match the platform to the client, not the client to a platform. Two paths:
  Webflow (or Webflow Source) when the team wants visual, no-developer editing; or a custom
  Astro site hosted on Vercel with Sanity CMS when they need more flexibility, performance,
  or room to scale. The choice is made to solve their current problems and set them up to
  grow. Design in Figma. Ops side: Stripe/Trello/Brevo.
- **Pitch rule (corrected 2026-10-26 per Ethan):** never present Webflow as what we build,
  or as the default. The pitch is platform fit: we pick the stack that fits how their team
  works and where they're headed. Only name a specific platform in an email when the lead's
  own research makes it relevant (e.g. they're already on Webflow and the angle is a monthly
  plan); otherwise talk about the outcome (a site their team can edit, that's fast, that
  scales), not the tool.
- Voice in pricing-adjacent copy: plain, direct, no wordplay, no em dashes (same rule as
  everywhere else, see `knowledge/voice-and-tone.md`).

## Pricing (November 2026, approved by Ethan and Blair 2026-11-03, citable when relevant)

When Ethan sends an updated pricing/tiers file, it replaces this section: update it here,
keep the date current, and note what changed in the commit message. This file is the only
pricing source the outreach, call-prep and booking-reply skills read. (Source for this
version: "Polymer pricing — November 2026", sent 2026-11-09. It replaced the separate
startup and church price sheets from 2026-10-11.)

One pricing view for both ICPs. No clients yet, so the priority is inbound, not margin:
builds are priced above freelancer pricing and well below agency pricing, with timelines
nobody else puts in writing.

**Outreach never closes a sale or quotes a final price** - every email's CTA is the
20-minute intro call (separate Cal.com link per ICP, see `config/system.yaml`). Public
prices below are fine to set expectations with. **Speed is the edge, so a price always
appears with its timeline**: "$6,500, live in 4 weeks", never the price alone. Don't call
it launch, intro or discount pricing - it's how we work. **Internal** items never appear in
an email.

### Initial builds

| | Sprint | Core | Custom |
|---|---|---|---|
| Price | $2,500 | $6,500 | From $12,000 |
| Scope | 1 long-form page | Up to 6 pages, with CMS setup (blog, case studies, sermons, events) | Scoped. Most church sites with Planning Center + YouTube land here |
| Live in | 2 weeks | 4 weeks | 6-10 weeks, set before start |
| Payment | 100% on signing | 50% on signing / 50% at design approval | 40 / 30 / 30, final payment at launch |
| Included | Custom design, responsive build, basic on-page SEO, 2 revision rounds, 30 days launch support | Same as Sprint | Same + strategy, CMS architecture, migration |

- Same tiers for churches and startups. **The Campaign tier is retired** - churches use
  Sprint for one-pagers (conferences, series, initiatives). **Church Core and the separate
  church prices are gone** - there's one Core and one Custom.
- Where the ICPs differ, it's one line, not a separate price, e.g. integrations:
  "Churches: Planning Center, YouTube · Startups: CRM, scheduling, analytics."
- **A "page" means a unique layout.** CMS items (blog posts, sermons, events, team bios,
  case studies) never count toward a tier's page total, however many there are. CMS adds
  setup work per collection, and migrating a large archive can push a project toward
  Custom, but the item count itself never does.
- Timelines count from the Kickoff Date: the business day after the first payment,
  completed onboarding questionnaire, brand assets and account access are in. Final content
  is due by a Content Due Date set at kickoff.
- Booking terms: if a project can't start for 30+ days after signing, a 25% deposit holds
  the slot; the rest of the first payment is due at work start.
- Capacity: "We take on a limited number of builds each month" is fine to say. Never
  publish slot counts.
- Hosting is billed directly by the platform, not by Polymer.

### Monthly plans

Same plans both ICPs, billed monthly in advance through Stripe, no contract. Ideal for (not
limited to) sites already on Webflow/Webflow Source; also fits Astro, Vercel and other
custom-code sites. A site on a hosted builder (WordPress, Squarespace, Wix, a church-specific
platform) needs a new build first - never pitch a monthly plan as a replacement for that.

| | Care | Grow (most popular) | Partner |
|---|---|---|---|
| Price | $500/mo | $1,000/mo | $2,500/mo |
| First response | 3 business days | 2 business days | 1 business day |
| Scope | Fixes, small edits, content updates | Care + new pages, landing pages, CMS work, small automations | Grow + design collateral, decks, brand work |

- **Partner Plus** ($5,000/mo) is Partner with twice the capacity. It's being added to the
  website as a standard option (Dec 2026); fine to mention when a lead clearly needs more
  than Partner.
- One plan covers both website work and AI & Systems work (Dec 2026) - the hours are shared.
- Plans are sold on what's included - uptime monitoring, a monthly site report, priority
  slot access for future builds, integration fixes - not on hours. Churches: Planning
  Center + YouTube monitoring is included.
- Hours don't appear in outward copy (see Internal). Extra 5-hour blocks are $1,000,
  upfront, good for 30 days, no rollover. Upgrade anytime; downgrades take effect at the
  next billing date.

### Internal only - quoted on intro calls, never in an email

These can appear in call-prep briefs and be said on a call. Never in outreach copy, a PR, or
anything published.

| Add-on | Price |
|---|---|
| Extra page (Sprint or Core) | $750 |
| Integration (Planning Center, YouTube, CRM, scheduling, etc.) | $1,500 each |
| Rush (any build, Foundations, AI & Systems Build or Tune-up) | +50% of the price, about half the timeline, only when there's room |

Example: church Core + Planning Center + YouTube = about $9,500.

### Free offers (approved by Ethan 2026-12-09, citable)

- A free 5-minute Loom audit of a prospect's homepage, or a free one-page punch list of
  fixes. Offered in the closing email of a sequence as the low-commitment alternative to a
  call.

### One-off services

- As of Dec 2026, any **first AI, automation or systems work** for a client goes through
  Foundations (see AI & Systems below), not a process audit or a scoped automation project.
- Scoped project (API work or fixes on a website we built or support): quoted, $1,500
  minimum. Under $3,000 paid upfront; $3,000+ split 50/50.

### Which offer to lead with

Use the prospect's current site to pick the angle (same signal `scripts/platform_detect.py`
already captures as `new_build_track` vs `subscription_track` - see that script and the
outreach-email skill's Step 0 for exactly how a lead gets tagged):

- **Already on Webflow (or Webflow Source):** best fit for a monthly plan. Startups: lead
  with Grow or Partner. Churches: lead with Care or Grow.
- **On Astro, Vercel, or another custom-code site:** a monthly plan still fits - frame it
  around ongoing updates and support from a dedicated team, not a rebuild.
- **On a hosted builder (WordPress, Squarespace, Wix, a church-specific platform):** lead
  with a new build. Sprint ($2,500, live in 2 weeks) as the low-risk entry point, Core
  ($6,500, live in 4 weeks) as the main offer.
- **Churches on Planning Center** (`[church].churchcenter.com`): still the strongest
  personalization angle - a site built to work with the Planning Center they already run.
  Integrations are no longer included in Core and their price is internal, so emails say
  what we connect to, not what it costs. Fine to cite Core's public price and timeline;
  the integration price is for the call.
- **Multi-campus churches, or startups that are Series B+ or need well past 6 page
  layouts:** Custom. Mention "from $12,000", never a specific quote.

The natural path to pitch, when relevant: start with a build, then stay on a monthly plan
with the same team.

### Other internal items

- Monthly plan hour caps (Care about 3, Grow 6 as of Dec 2026, Partner 15, Partner Plus
  30) and 15-minute time tracking
- Rush rules: on monthly plans there's no fee, rushed requests count hours at 1.5x;
  site-down issues are never charged extra. Max one rushed project at a time, never at
  another client's expense; the client must turn feedback around in 1 business day; if
  Polymer causes the slip, the rush fee is refunded.
- Foundations add-ons (Voice Kit $750, Prompt Library $750) are internal line items. Clients see one Foundations price that includes whatever they asked for.
- Market reference: freelancers $500-2k per site; small to mid agencies $5-10k for a
  one-pager and $15-40k for 5-8 pages over 8-12 weeks; bigger shops $50k+
- Slot counts (Sprint 1 every 2 weeks, Core 1 every 4 weeks to start; Custom on its own
  schedule)
- The client-goes-silent policy (Content Due Date, pause, restart fees) - it's in the Terms
  of Service, but don't raise it in sales copy
- Friends discount (10%, shown as a line item)
- Internal active-work limits and how the team staffs requests
- Hourly rate for extra meetings outside a plan ($150/hr)
- Any mention of discounts, negotiation room, or "early client" pricing

### PENDING (not yet confirmed - do not cite)

- Whether builds with integrations still require an active Care plan after the 30-day
  launch support window (open item from the source doc, unconfirmed as of 2026-10-11).

## AI & Systems (December 2026, approved by Ethan and Blair)

**Use: call-prep briefs and intro calls.** Not cited in cold outreach emails until Ethan
says the offer is part of outreach - outreach stays build-first for now.

What it is: Polymer finds where a team's work breaks and builds the fix - automations,
dashboards, knowledge bases, internal tools - using AI where it actually helps. Sold on
outcomes, never on "AI" itself. Async-first: three live calls in Foundations, everything
else on the client's schedule; on-site work is quoted with travel. The only discounts are
for commitment, and they're shown openly: Implementation, and the website bundle below.
Never negotiated.

How people start (same as web): a free intro call, then one proposal at one flat price.

| | Foundations | Implementation | Custom |
|---|---|---|---|
| Price | From $2,500 | $7,500 | From $15,000 |
| What | Setup, AI use policy, training, Opportunity Map | Foundations + Voice Kit + 2 Standard Builds or 1 Large Build, picked from the map | Bigger systems, scoped on a call |
| Timeline | 3 weeks | About 7 weeks (map in week 3) | Quoted |
| Payment | 100% on signing | 50% on signing / 50% when the map is delivered | Own contract |

**Foundations** - from $2,500, 3 weeks, fixed price, 100% upfront. Required before any first
AI or systems work, for new leads and existing website clients alike (existing plan clients
can get small automations inside plan hours without it). Core includes: a 45-minute kickoff,
a team context form (or short recorded video answers) instead of interviews, a one-week
time log, an AI use policy, team AI workspace setup, one 60-minute training for leaders and
team, and the **Opportunity Map**: every fix ranked, with today's number, a target, its
yearly dollar value and a fixed price, presented on a live call. Optional add-ons, quoted
inside the one Foundations price: Voice Kit ($750) and Prompt Library ($750). Everything
included = $4,000.

**Implementation** - $7,500 flat: Foundations with a Voice Kit included, plus 2 Standard
Builds or 1 Large Build, chosen from the map. Prompt Library is the one optional add-on
($750, so $8,250). The price doesn't change after the map. Recommend it only when the lead is ready to build and already names obvious
workflows, dashboards or automations they want; if the map ends up supporting fewer Builds,
there's no adjustment. Saves $1,750 against buying the pieces separately ($9,250).

**Bundle** - a website (Sprint, Core or Custom) plus any AI & Systems package saves 10%.
One proposal with both packages and one "Bundle saving (10%)" line, so the client gets one
contract and one invoice: 50% on signing, 50% at website launch (Custom bundles use their own
schedule). Internally it runs as two projects (website and AI & Systems), and the client gets
one welcome email for each. Doesn't apply to monthly plans.

**Monthly plans** - one plan covers website and systems work. On Partner and Partner Plus,
core Foundations runs inside the first month's hours. Care and Grow clients buy Foundations
separately.

**After Foundations**, the client picks: fixed-price Builds, a monthly plan to work through
the map, or both. The map presentation is the review call; the "Your map: next steps"
proposal that follows lists the Builds they picked by name, preselected, at one total.
Implementation clients skip that proposal (their Builds are included) unless they want more.

| Build | Price | Timeline | Payment |
|---|---|---|---|
| Standard | $3,000 | 2-3 weeks | 100% upfront |
| Large | $6,000 | 3-5 weeks | 50% at kickoff / 50% at sign-off |
| Custom | from $15,000 | quoted | own contract |
| Tune-up (refreshed map, 2-4 new priced items) | $1,500 | 1 week | 100% upfront |
| Extra training session | $750 | - | 100% upfront |

- **Standard** = all true: one process start to finish, up to 3 connected tools, runs inside
  tools they already have, doesn't store its own data or history, one type of user.
- **Large** = any true: 4+ connected tools, a custom screen/app/dashboard, stores data or
  history over time, different access for different roles. Over about 30 hours is Custom,
  or split into smaller Builds.
- Sizes and prices are set on the map before work starts. A Build ends at client sign-off;
  no separate support period. Later fixes go through a monthly plan or a new Build (5-hour blocks exist but are never pitched).
- Partner plans include one Tune-up a year. Returning within 18 months of their last
  Foundations or Tune-up starts with a Tune-up; after that, Foundations again.
- Four outcome categories to describe likely work: **Find** (answers in one place), **See**
  (numbers at a glance), **Make** (on-brand content, faster), **Move** (admin that runs
  itself).
- Tool-agnostic: ChatGPT, Claude, Copilot, Gemini - whatever fits; the client's guidelines,
  voice and prompts live in their own files.
- Proof to mention on calls: Landmark Church's staff hub (one place for staff numbers,
  answers, on-brand designs and approvals). Don't attach numbers to it in writing.

## What we sell to each ICP

- **Startups**: a credible, high-craft marketing site shipped fast, without agency bloat
  pricing, on a platform matched to them: their team edits content without a developer
  (Webflow, or Sanity on a custom Astro build), and the site can scale with them.
- **Churches**: websites that integrate with the tools the church already runs on —
  Planning Center / Church Center especially (events, groups, sermons, giving, check-in).
  PENDING: integration calculator scope (waiting on Chris's list of productized modules).

## Proof points

- Fispoke (fintech): full site redesign and migration off Wix, shipped 2026.
  Full case study PENDING — until it exists in knowledge/case-studies/, emails may say
  we redesigned a fintech company's site but may NOT attach numbers or outcomes to it.
- PENDING: everything else. This is the biggest personalization blocker — see
  knowledge/case-studies/README.md for the template.
