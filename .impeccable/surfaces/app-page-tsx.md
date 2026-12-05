---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["components/Header.tsx","components/Footer.tsx","app/globals.css"]
---

# Home page surface brief

Scope: `/` (home), with the shared header, footer, and type system that every page inherits. Mode: Persuade.

Audience: CEO or owner of a small to mid-size company, skeptical of AI hype, deciding whether to trust an outside firm. Job: judge in seconds whether this firm produces checkable results, then take a low-risk step (case studies, scorecard, a call). Proof on hand: five anonymized case studies with measured figures; the four-step method; the hours estimator. Constraints: logo files and six brand colors are fixed; copy, case studies, and functionality unchanged; WCAG 2.2 AA; no animation over 300 ms; no photos of the firm's own yet (toned Unsplash placeholders marked for replacement).

## Direction contract

THESIS: The firm writes you a letter and encloses its statement of hours. One measured column of serif on white, with the proof typeset as a real document rather than a stats banner. It refuses the category's hero image, pill buttons, and four-number band.

OWN-WORLD: White ground (#fff) with paper (#F7F5F0) reserved for enclosed documents; ink (#0F1B2D) for all text and the only filled button; coral (#D9644A) as one underline or one mark per screen, never a fill; slate for secondary text; mist for hairlines. Display and reading serif: Libre Caslon Display and Libre Caslon Text. Small caps and labels: Albert Sans, tracked. Components are typographic: hairline rules, margin notes, numbered folios; no cards, no icons, no rounded chrome.

STORY: The visitor reads one plain sentence, sees a statement of hours they could audit, understands the four-step method, estimates their own number on a printed-form estimator, and books a call. Belief: this firm measures and reports; it does not sell hype.

FIRST VIEWPORT: Small-caps nav on white. A 640px letter column holds the headline (Caslon Display, about 62px) and a serif lede; beneath, an ink button and a coral-underlined link. In the right margin, a narrow index lists the four headline results under a hairline; it stays fixed while the enclosed statement scrolls into view. The primary action is the ink button "See the case studies".

FORM: The Letter, position 1 on the refined grounded list of five (Atrium, Letter, Gallery, Spread, Bands). seed:c0dfd0cf598da95c. Signature interaction: the margin index pins as the page scrolls through the hero and the enclosed statement, then releases. Motion grammar: a single 240 ms ease-out settle on the enclosed documents as they enter; nothing else moves.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
