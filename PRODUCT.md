# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary buyer:** the CEO or owner of a small to mid-size company who decides directly whether to bring in outside help. They are paying for AI tools (Microsoft 365 Copilot, ChatGPT, Claude, Gemini) and cannot say what those tools have saved. They visit to judge, quickly, whether this firm can turn that spend into measured results, and what the first step costs them in time and risk.

The site's copy is deliberately not limited by company size or geography: larger organizations and clients outside the US are welcome, but the primary reader is the small-to-mid-size decision maker.

Secondary visitors, confirmed by existing pages: people who take the AI Maturity Scorecard to see where their company stands, and people looking for training or support for agents they already run.

## Product Purpose

Proleptic Advisory is an AI consultancy offering three services:

- **AI Solutions:** designing and building AI agents that finish real back-office tasks end to end (document translation and extraction, questionnaires and due diligence, contract first-pass review, employee and HR support, reporting).
- **Training & Enablement:** platform training, an advanced builder course, coaching, office hours, and executive briefings so clients can build and run agents themselves.
- **Support & Managed AI:** monitoring, accuracy checks, and a monthly value report for agents in production.

The website exists to win a first conversation. Success is a qualified visitor booking a 30-minute scoping call, taking the scorecard, or sending a message.

## Positioning

Every engagement starts with a recorded baseline and ends with a number the client's own team can check: hours saved per agent, converted to dollars, reported monthly. The firm builds on platforms the client already owns, hands each agent to a named owner in the business, and trains the client's people so the capability stays in-house. It brings the delivery discipline of an enterprise agent program (lifecycle, test environments, certification, value tracking) without a large firm's timeline or cost.

## Operating Context

- Delivery cadence: request to working agent in four to six weeks. Steps: Discover (agree the result, record the baseline), Build (on the client's platform, tested on real documents), Train (alongside the build), Hand over (named owner, documentation, monthly number).
- Platforms: the site names no vendor platform (owner decision, 2026-12-16: naming Copilot Studio and Claude read as too specific and cheap). It says "the platforms you already own". The only exception is the scorecard form, which asks visitors which AI tools they pay for.
- Meetings in person, on Microsoft Teams, or on Google Meet, in the client's time zone.
- Headquartered in South Florida; takes on engagements anywhere, in the client's time zone. The site does not claim existing clients in named regions.

## Capabilities and Constraints

- **Site pages:** Home, Solutions, Training, Support, Case studies, AI Maturity Scorecard (10 yes/no questions, 4 maturity levels, result shown without email), About, Contact, Privacy, 404.
- **Interactive pieces on Home:** services tabs, a before-and-after case study explorer, and an hours-back estimator (people, hours per week, share of time removed, hourly cost; assumes 46 working weeks; default share is a conservative 50%).
- **Stack:** Next.js static export, TypeScript, Tailwind CSS, hosted on Cloudflare Pages; push to `main` deploys. All copy lives in `content/site.ts`. No new dependencies without the owner's approval.
- **Forms:** Formspree (contact, scorecard results), delivered to nabih@nabihsabeh.com (since 2026-12-14; the @prolepticadvisory.com addresses were retired). The site's public contact address is also nabih@nabihsabeh.com. No cookies, no third-party trackers; analytics, if enabled, is Cloudflare Web Analytics only.
- **Booking:** a Google Calendar appointment schedule is planned; until its link is set, booking buttons go to `/contact`.
- **Open decision, commercial model:** pricing and engagement terms (for example a pilot followed by a retainer) are undecided. Do not show prices, fee structures, guarantees, or engagement terms on the site until the owner decides.
- **Legal entity:** the LLC is not yet formed; the copyright line reads "Proleptic Advisory" until it is.

## Brand Commitments

- **A firm, not a person.** The site speaks as "we" and "our team". No founder name, no "I", no personal bio or headshot.
- **Name:** Proleptic Advisory, from the Greek _prolepsis_, acting on the future before it arrives. Tagline: "Act before the future arrives."
- **Protected logo (owner-mandated, 2026-12-05):** use the existing logo files exactly as they are: `public/brand/logo-primary.png` on light grounds, `logo-reverse.png` on dark grounds, `logo-black.png`, `logo-square.png`, `monogram.png`, and the favicons. Never recolor, redraw, crop, stretch, re-letter, restyle, animate, or change the proportions of the logo or its coral dot. Scale only uniformly. Source files in `brand-source/` are never edited.
- **Protected brand colors (owner-mandated, 2026-12-05):** the primary palette is fixed: ink `#0F1B2D`, paper `#F7F5F0`, coral `#D9644A`, slate `#4A5A6E`, mist `#E4E8EE`, white `#FFFFFF`. Redesigns may change how much of each color a page uses and where, but must not replace these colors or introduce a new brand hue. Tints and shades derived from them are allowed for states and depth.
- **Open to redesign:** page layouts and composition, typography everywhere except the logo, navigation, sections, buttons and components, spacing and hierarchy, imagery, animation and interaction. Content, case studies, anonymization, and functionality stay unchanged.
- **Voice:** plain, specific, measured. Short sentences, numbers over adjectives, no hype. The owner rejected wordy pages and anything that reads as generated: say less, prove more.
- **Imagery:** no robots, brains, circuit boards, glowing nodes, or sparkle motifs. No third-party company logos; product names in plain text only.
- **Primary call to action:** the hero leads with proof (case studies) and the scorecard; "Book a call" lives in the header and at the end of pages rather than as the first ask.

## Evidence on Hand

- **Four case studies** in `content/site.ts`, rewritten from the owner's "AI Agent Case Studies" deck: tax filing translation (15 min per document, down from 3–8 hours), investor questionnaires (about 90% right on first pass, 200–400 analyst hours a year), NDA first pass (4 min, pilot), and HR policy agent (one month from takeover to pilot, target about 10,000 cases a year deflected). A fifth, the agent delivery program (10 agents across 5 business units), was removed by the owner on 2026-12-16 because the figure read as small; do not restore it or cite "10 agents". Client names withheld; pilot and target figures labeled as such.
- **Approved, anonymized:** these engagements come from the owner's work for their current employer, which approved publishing them in anonymized form (confirmed by the owner on 2026-12-05). The client stays unnamed: future work must not add detail that could identify it (industry specifics, geography, team names, exact dates) and must not present the engagements as separate clients.
- **Third-party statistic:** "About 5% of enterprise AI pilots reach rapid revenue growth" (MIT NANDA, _The GenAI Divide: State of AI in Business 2025_), cited with its source.
- **About page (rebuilt 2026-12-16):** a letter from the firm (signed by the firm, never a person), facts at a glance, four beliefs, four refusals ("What we will not do"), and a good-fit / not-yet list. Every statement restates the existing method or the origin already on the site; it cites the MIT NANDA figure above. It deliberately carries no agent counts or headcount.
- **Photography:** five Unsplash photos with credits in `content/site.ts` under `photos`.
- **Buyer-review rules (owner-approved, 2026-12-16):** after a review of the site as a prospective customer, the owner approved these standing rules. Do not reintroduce the old wording.
  - No "clients" in the plural and no "confidentiality agreements": the disclosure reads "Published with approval, in anonymized form."
  - No claim of clients in named regions.
  - Never call a pilot "in production" or "shipped". Two of the four agents are in production (tax, finance) and two are in pilot (legal, HR).
  - Headline figures are measured results only. The HR target (about 10,000 cases a year) appears only in that case study's outcome, labeled as a target. The finance case leads with about 90% right on the first pass.
  - Support copy makes no staffing or cadence promises (no named engineer, daily support line, or "one automation a month"); response times are "agreed before we start".
  - No anecdotes about agents inventing answers. Say that accuracy targets are set before the build and met before release.
  - Delivery time is "four to six weeks" everywhere. The call is a "30-minute scoping call" everywhere.
  - Training is "platform training" and a "builder course": no "academy", "corporate university", or certification of people. Certification of an agent before release is fine.
  - No vendor or product names (Copilot Studio, Claude, Gemini, ServiceNow) in copy or case studies; case studies show function and status only.
  - Photo credits are kept in `content/site.ts` but not shown on the page.
  - The contact page shows the booking card only when a real calendar link is set.
- **Absent, never fabricate:** testimonials or client quotes, client names or logos, awards, certifications, team bios, press mentions, prices.

## Product Principles

1. **Proof before the ask.** Show measured results and let the visitor estimate their own before asking for a meeting.
2. **Every number is checkable.** Use only figures from real baselines, pilots, or cited sources, and label pilot and target figures as such.
3. **Less copy, more evidence.** Prefer one precise line and one real number over a paragraph.
4. **The client owns the result.** Named owners, handover, and training are part of the offer, not add-ons.
5. **Protect the source.** Nothing on the site may expose the owner's employer or its clients.

## Accessibility & Inclusion

WCAG 2.2 AA. Every interactive element is keyboard reachable with a visible focus ring; tabs follow the WAI-ARIA tabs pattern. Works at 375 px wide with no horizontal scroll. Respects `prefers-reduced-motion`; no animation longer than 300 ms. `npm run a11y` runs pa11y on every page at 375 and 1280 px.
