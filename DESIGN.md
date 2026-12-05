---
name: Proleptic Advisory
description: A letter on the firm's letterhead, with its statement of hours enclosed.
colors:
  ink: "#0F1B2D"
  slate: "#4A5A6E"
  paper: "#F7F5F0"
  coral: "#D9644A"
  mist: "#E4E8EE"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Libre Caslon Display, Libre Caslon Text, Georgia, serif"
    fontSize: "62px"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Libre Caslon Display, Libre Caslon Text, Georgia, serif"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: 1.12
  title:
    fontFamily: "Libre Caslon Display, Libre Caslon Text, Georgia, serif"
    fontSize: "26px"
    fontWeight: 400
    lineHeight: 1.2
  running-head:
    fontFamily: "Libre Caslon Display, Libre Caslon Text, Georgia, serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.25
  numeral:
    fontFamily: "Libre Caslon Display, Libre Caslon Text, Georgia, serif"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontFeature: "lining-nums tabular-nums"
  body-lg:
    fontFamily: "Libre Caslon Text, Georgia, Times New Roman, serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Libre Caslon Text, Georgia, Times New Roman, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.12em"
    fontFeature: "tabular-nums"
  button:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.1em"
rounded:
  control: "0px"
  card: "0px"
spacing:
  hairline-pad: "4px"
  gutter: "24px"
  gutter-md: "48px"
  stack-sm: "20px"
  stack-md: "32px"
  stack-lg: "40px"
  column-gap: "40px"
  column-gap-md: "80px"
  section: "80px"
  section-md: "112px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "52px"
  button-secondary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  link-marked:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 0 1px 0"
    height: "44px"
  field-input:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "10px 14px"
    height: "50px"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "48px 56px"
  sheet-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0"
    height: "44px"
---

# Design System: Proleptic Advisory

## Overview

**Creative North Star: "The Letter"**

The site is a letter on the firm's letterhead with documents enclosed. The ground is white, the way a sheet of correspondence is; everything on it is set in ink, in a text serif at a reading size, down one measured column. Proof is not shouted in a stats band: it arrives as an enclosed document, a cream sheet carrying a statement of hours with ruled rows and right-set figures, the kind of report the firm promises its clients monthly. The reader is a skeptical owner, and the page earns trust by looking like something they could audit rather than something that was marketed at them.

Density is editorial and unhurried. Sections open with a hairline across the page and a running head that sits in the left margin and pins while its content scrolls, as a heading in a letter would. Labels are small, tracked, uppercase sans, the running heads and folios of a printed document. Figures are set in the display serif with lining, tabular numerals so they align in columns. There are no cards, no icons, no rounded chrome, no fills except the one ink button and the enclosed sheets. Coral, the brand's one warm color, is used as a mark: a one-pixel underline, a rule above the "after" column, a tab indicator, never a surface and never a fill.

The build confirmed what the direction rejected: the category hero photograph, pill buttons, and the four-number band. The one piece of motion is a 240 ms settle on enclosed documents as they enter; nothing else on the page moves except a 160 ms color change on buttons and a 200 ms fade on tab panels.

**Key Characteristics:**

- White ground; paper reserved for enclosed documents
- Ink for text and the single filled button
- Coral as a one-pixel mark, never a fill; bars and bullets are ink
- Hairline rules (1px, ink or mist) are the only structure
- Caslon display and text serif; Albert Sans small-caps labels
- Zero radius everywhere; no icons; no cards
- One 240 ms settle; otherwise still

## Colors

Six protected brand colors, used by weight rather than by variety: almost everything is ink on white, with paper for enclosures and coral as a single mark.

### Primary

- **Ink** (`{colors.ink}`): all running text, headings, numerals, the hairline that opens a section (`.rule`), the border of every button, the fill of the one primary button, the 6px bullet dot, the filled portion of range tracks, comparison bars, and the scorecard progress rule. Also the `::selection` background with white text.
- **Coral** (`{colors.coral}`): the mark. A 1px underline beneath a label-style link (`border-b border-coral`), the underline on hover (nav, row titles, index titles) and on the active nav item, a 1px rule above the "after" column, a 40px by 1px indicator under the selected service tab, and the 2px focus outline on every focusable element. It is never wider than a hairline and never a fill.

### Neutral

- **White** (`{colors.white}`): the page ground, header and footer, the primary button's text, and the matted plate behind photographs (`.sheet-white`).
- **Paper** (`{colors.paper}`): the enclosed documents only (`.sheet`): the statement of hours, the case explorer sheet, the estimator form. Also the secondary button's hover fill.
- **Slate** (`{colors.slate}`): secondary text (ledes, list bodies, captions, labels) and the primary button's hover fill.
- **Mist** (`{colors.mist}`): soft hairlines (`.rule-soft`, row dividers, list separators), the unfilled portion of range tracks, comparison bars, and the scorecard progress rule, and the 1px keyline around a white plate.

### Named Rules

**The One Mark Rule.** Coral appears as a 1px underline, rule, or indicator, at most one or two per screen, and never as a background, a bar, a bullet, a button fill, or a text color. Its rarity is what makes it read as a pen mark.

**The Enclosure Rule.** Paper is a document, not a section. It appears only on a `.sheet` that carries a typeset artifact (a statement, a form, a case sheet) and never as a band or page background.

**The Protected Palette Rule.** Ink `#0F1B2D`, paper `#F7F5F0`, coral `#D9644A`, slate `#4A5A6E`, mist `#E4E8EE`, and white `#FFFFFF` are fixed by the owner. Redistribute them freely; never replace them, add a seventh hue, or recolor the logo. Tints and shades of these six are permitted for states and depth (the sheet shadows are ink at 6% and 35%).

## Typography

**Display Font:** Libre Caslon Display 400 (with Libre Caslon Text, Georgia, serif)
**Body Font:** Libre Caslon Text 400 and 700, roman and italic (with Georgia, Times New Roman, serif)
**Label Font:** Albert Sans 400, 500, 600 (with system-ui, sans-serif)

**Character:** A formal correspondence pairing. Caslon Display carries every heading and every figure at a single light weight, so hierarchy comes from size and position rather than boldness. Caslon Text sets the reading column at 18–19px with a generous 1.6 line-height. Albert Sans, tracked and uppercase, does the small jobs a typewriter or a running head would: labels, folios, nav, button text, captions. Fonts load through `next/font` with `display: swap` and are exposed as `--font-display`, `--font-text`, and `--font-sans-ui`.

### Hierarchy

- **Display** (400, 42px → 62px at 768px, 1.08, −0.01em): page title (`h1`) in the letter column. `text-wrap: balance`, `hanging-punctuation: first`.
- **Headline** (400, 32px → 40px, 1.12): section running heads (`h2`), set in the left margin column.
- **Title** (400, 24px → 26px, 1.2): entry titles in ruled lists, case titles on sheets, mobile nav items, the footer tagline.
- **Running head** (400, 22px, 1.25): sub-headings inside a document ("What we built", "Problem", "Outcome"). Lists under them use a 6px ink dot bullet with 16px gap and 16px between items.
- **Numeral** (400, lining tabular, 1, −0.01em): figures at 22px (estimator outputs), 28–32px (ledger, index, statement), 52px (estimator total), 72–96px (case-study headline figure). Always the display serif; never bold.
- **Body large** (400, 20px → 22px, 1.6): the lede under a page title and the summary under a case title.
- **Body** (400, 18px → 19px, 1.6): all running text. `.measure` caps a paragraph at 62ch; list bodies are capped at 52–56ch inline.
- **Small** (Albert Sans 400, 14px, 1.5, slate): captions, notes, metadata lines, copyright.
- **Label** (Albert Sans 500, 12.5px, 0.12em, uppercase, tabular): the `.index-number` class. Nav links, column and row labels inside documents ("Before", "After", "Prepared from"), table heads, folio numbers ("01"), underlined link text, figure captions. Never a kicker above a page or section title.
- **Button** (Albert Sans 600, 13px, 0.1em, uppercase, 1): all three button variants.

### Named Rules

**The One Weight Rule.** Every serif heading and every figure is Caslon at weight 400. Emphasis is size, position, or a hairline, never bold serif. Albert Sans goes to 500 for labels and 600 for buttons; 700 serif exists only for inline strong text.

**The Small-Caps Running Head Rule.** Anything that names, numbers, or points is set in the label style: 12.5px Albert Sans, 0.12em, uppercase. A link in this style carries a 1px coral underline as a border, not text-decoration.

## Layout

One page container (`.container-page`), 1180px content width with 24px side padding, 48px from 768px. Section vertical rhythm is 80px top and bottom, 112px from 768px; a section with a divider opens with a 1px ink `.rule` and 48–64px of padding beneath it.

The signature grid is the letter-and-margin split: a 340px left column (260px when wide or on the scorecard, 320px on case studies) holding the running head, intro, and any tab list, and a flexible right column holding the content. Gap is 40px, 80px from 768px. The left column is `position: sticky` at `top: 112px` on desktop and releases when its section ends. The home hero inverts this: the letter column (max 640px, indented up to 120px on desktop) sits left, and a 240–260px margin index of figures pins on the right at `top: 96px`, spanning the two left-column rows (the letter, then the enclosed statement 112px below it). Under 768px the order is letter, index (full column width), enclosure.

Lists are ruled rather than boxed: each entry opens with a 1px mist hairline and 28–32px of vertical padding; two-column lists use a 64px column gap. Inside documents, tables use a 1px ink head rule and 1px mist row rules with 20px row padding. Under 768px everything stacks to one column; the three-service tab list becomes a row of three bordered buttons and the mobile nav is a full-width white panel under a 1px ink rule. Breakpoints are Tailwind's `sm` 640px, `md` 768px, `lg` 1024px; `md` is the one that matters.

## Elevation & Depth

Flat. Depth is conveyed by material, not by shadow vocabulary: a paper sheet set on the white page reads as an enclosed document because its tone differs, and one soft shadow beneath it lifts its lower edge a few millimetres off the page. Nothing else on the site casts a shadow; buttons, inputs, nav, lists, and sections are flush with the ground. Hover and focus never add elevation; they change a color or an underline.

### Shadow Vocabulary

- **Sheet** (`box-shadow: 0 1px 0 rgba(15,27,45,0.06), 0 24px 48px -28px rgba(15,27,45,0.35)`): the paper document resting on the page. Used only with `.sheet`.
- **Plate** (`box-shadow: 0 0 0 1px #E4E8EE, 0 24px 48px -28px rgba(15,27,45,0.3)`): a white photographic mat with a mist keyline, used only with `.sheet-white`.

### Named Rules

**The Enclosure-Only Shadow Rule.** A shadow means "this is a separate sheet lying on the letter". It appears under enclosed documents and plates and nowhere else; never under buttons, menus, or hover states.

## Shapes

Square. `--radius-control` and `--radius-card` are both 0px, and every button, input, sheet, plate, panel, and progress rule has hard corners. The only circles are the 6px ink bullet dot and the 16–18px white range thumb with a 1px ink ring, both of which are typographic marks rather than chrome. Borders are 1px hairlines in ink (structural: section openers, table heads, button outlines, input baselines) or mist (soft: row and list dividers). Photographs are matted on a white plate at 4:5, or 21:9 as a band, rendered grayscale, lightened (`brightness 1.12`, `contrast 0.98`) and `mix-blend-mode: multiply` so they tone to the paper rather than sit on it. There are no icons anywhere; where a glyph might appear, a word or a figure appears instead.

## Components

### Buttons

Typographic and square, one filled. Set in Albert Sans 600, 13px, 0.1em uppercase, on a 52px minimum height with 28px side padding and a 1px ink border.

- **Shape:** hard corners (0px).
- **Primary** (`button-primary`): ink fill, white text. The one filled element on a page; used for the page's main ask ("See the case studies", "Book a scoping call", the estimator's CTA in the form's footer row beside its note).
- **Hover / Focus:** 160 ms ease on background, color, and border; primary shifts to slate. Focus is the global 2px coral outline at 3px offset. Disabled is 50% opacity.
- **Secondary** (`button-secondary`): transparent with the ink outline; hover fills paper. The scorecard's answer buttons are this variant at 72px tall and 20px serif.

### Marked links

The letter's hyperlink. A label-style link (`.index-number`, 12.5px, 0.12em, uppercase, ink) on a 44px hit height with a 1px coral `border-bottom` and 1px bottom padding. Used for every secondary action ("Take the 3-minute AI scorecard", "Explore AI solutions", "All five case studies"). Links set in running text or in a document row (statement row titles, case index titles) are plain ink with no underline at rest and take a 1px coral underline at 5px offset on hover; `.link` is the inline variant that carries the coral underline at rest.

### Sheets (enclosed documents)

- **Corner Style:** square.
- **Background:** paper (`.sheet`) for typeset documents; white (`.sheet-white`) for a photographic plate.
- **Shadow Strategy:** the Sheet or Plate shadow (see Elevation); the only shadows on the site.
- **Border:** none on paper; a 1px mist keyline on white plates.
- **Internal Padding:** 24px by 32px on mobile; 48–56px by 40–48px from 768px. Plates use 16–20px.
- Content inside a sheet is a document: a logo-and-label header above a 1px ink rule, a headline, a 52ch intro in slate, then ruled rows. The case sheet puts its platform and status as a 14px meta line beneath the title, not an eyebrow above it. The statement sheet enters with the 240 ms settle; the comparison bars inside the case sheet are static 8px ink-on-mist rules with no entrance.

### Inputs / Fields

- **Style:** no box. A transparent field with a single 1px ink baseline (`border-bottom`), 50px minimum height, 10px by 14px padding, body serif at 18px.
- **Focus:** the baseline thickens to 2px and turns coral; no outline.
- **Error:** a 2px coral baseline via `aria-invalid`.
- **Range** (`.range`): a 1px track, ink to the left of the thumb and mist to the right, with a 16–18px white circular thumb ringed in 1px ink. The thumb fills coral while dragged and takes the coral focus outline. Each slider sits under a mist hairline with its label in body serif and its value as a 22px numeral, set right.

### Navigation

- **Style:** a white header, 80px tall (96px from 768px), logo left at 48–64px high, nav right with 36px gaps. Links are the label style in ink with a 44px hit height.
- **States:** hover underlines in coral at 6px offset; the current page carries that underline permanently. "Book a call" is the same label with a 1px ink `border-bottom` that turns coral on hover.
- **Mobile:** a text toggle ("Menu" / "Close") in the label style; the panel drops below the header as a full-width white sheet under a 1px ink rule, listing pages as 26px serif titles on mist hairlines, with a full-width primary button beneath. 200 ms opacity transition, none under reduced motion.

### Ruled list

The letter's paragraph list. Each entry opens with a 1px mist hairline, 28–32px vertical padding, a 24–26px Caslon title, a 52ch slate body, and optionally a marked link. Two columns from 768px with a 64px gap. The ordered form is used for the four-step method.

### Ledger (margin index)

A narrow column of figures under a 1px ink hairline: each row a 30px tabular numeral in ink over a 14px slate label, separated by mist hairlines with 16px padding, and a small caption beneath. Pins in the right margin at `top: 96px` beside the letter and its enclosure and releases after them; on a phone it sits between the two at full column width.

### Progress rule

The scorecard's progress bar is a 1px mist rule with an ink fill that grows by width over 200 ms (none under reduced motion), square-ended, under a label-style "question n of 10" line.

### Case index

A contents list: 1px ink rule above, mist rules between; each entry a 26px Caslon title and a slate metadata line on the left, the figure as a 28–32px numeral set right like a page number. Hover underlines the title in coral at 5px offset.

### Tabs

Typographic, no chrome. Service tabs on desktop are a vertical list of 26px Caslon labels on mist hairlines, slate at rest, ink when selected or hovered, with a 40px by 1px coral indicator fading in under the selected one; under 768px they become three 44px ink-outlined buttons, the selected one filled ink. Case explorer tabs are label-style text with a transparent `border-bottom` that becomes coral when selected. Panels fade in over 200 ms.

## Do's and Don'ts

### Do:

- **Do** keep the ground white and reserve paper (`#F7F5F0`) for `.sheet` documents that carry a typeset artifact.
- **Do** use ink for every heading, figure, and body line, and fill only the primary button with it.
- **Do** mark with coral: a 1px underline, a 1px rule, a 40px by 1px indicator. One or two marks per screen.
- **Do** fill bars, bullets, and progress with ink on mist; a 6px ink dot is the list bullet.
- **Do** structure with 1px hairlines (ink to open, mist to divide) and 28–32px of padding around each ruled entry.
- **Do** set every figure as a Caslon numeral with lining tabular numerals, right-aligned where it sits in a column.
- **Do** set labels, folios, nav, and secondary links as 12.5px Albert Sans, 0.12em, uppercase.
- **Do** pin the left margin column (`sticky`, `top: 112px`) and let it release when the section ends.
- **Do** keep motion to the 240 ms settle on the entering statement, the 160 ms button color change, the 200 ms panel fade, and the 200 ms progress-width change, each removed under `prefers-reduced-motion`.
- **Do** use the protected logo files from `public/brand/` unchanged, scaled uniformly only.

### Don't:

- **Don't** add a seventh color, recolor the six brand colors, or use coral as a background, bar, bullet, button fill, or text color.
- **Don't** set a section on an ink ground; the page stays white end to end, and the dark `.btn-on-dark` variant in the stylesheet is unused.
- **Don't** round a corner: controls and surfaces are 0px. The bullet dot and range thumb are the only circles.
- **Don't** draw cards. A boxed, bordered, shadowed container is not in this world; a paper sheet is a document, not a card.
- **Don't** use icons, glyphs, or arrow characters where a word or a figure can do the job.
- **Don't** bold a serif heading or figure; weight stays at 400 and hierarchy comes from size.
- **Don't** add shadows outside `.sheet` and `.sheet-white`, or lift anything on hover.
- **Don't** run an animation longer than 300 ms or animate anything other than opacity, transform, and color.
- **Don't** use a full-bleed hero photograph, a pill button, or a stats band; figures live in the ledger and the statement.
