# Proleptic Advisory Website: Build Specification

Version 1.0, November 27, 2026. Owner: Nabih Sabeh (gnsabeh@gmail.com).

This file is the single source of truth for building prolepticadvisory.com in Cursor. Build exactly what is written here. Where something is unclear, ask the owner instead of guessing.

---

## 0. How to use this file in Cursor

1. Create an empty folder named `proleptic-advisory-site` and open it in Cursor.
2. Save this file in the folder root as `SPEC.md`.
3. Create `.cursor/rules/project.mdc` and paste Section 2 (Rules for the builder) into it.
4. Open Cursor chat in Agent mode and send:
   > Read SPEC.md in full. Build Milestone 1 only (Section 15). Follow every requirement. Do not add dependencies that are not listed in Section 3 without asking me first. When you finish, list what you built and anything you could not complete.
5. Review the result in the browser (`npm run dev`). Then send "Build Milestone 2", and so on.
6. After each milestone, run `npm run build` and `npm run todos` and fix anything that fails.

---

## 1. Goal and success criteria

**Goal.** A fast, credible website that makes a CEO of a 50 to 500 person South Florida company think "these people know what they are doing" within 5 seconds, and gives them two clear next steps.

**The two conversions, in priority order:**

1. An executive takes the AI Maturity Scorecard and books a free 30-minute review.
2. A program chair (Vistage, EO, SHRM, chamber, Rotary, industry association) requests a free talk for their group.

**Success criteria:**

- A visitor can describe what Proleptic Advisory does after reading only the hero section.
- Lighthouse scores of 95 or higher for Performance, Accessibility, Best Practices, and SEO on mobile.
- Largest Contentful Paint under 1.5 seconds on a mid-range phone.
- Every page works at 375 px wide with no horizontal scroll.
- No invented testimonials, client names, numbers, or credentials anywhere on the site.

---

## 2. Rules for the builder (copy into `.cursor/rules/project.mdc`)

```
- Stack: Next.js (latest stable, App Router), TypeScript in strict mode, Tailwind CSS. Static export (output: 'export'). No server code, no API routes.
- All website text lives in content/site.ts. Components read from it. Never hard-code copy inside components.
- Never invent testimonials, client names, statistics, logos of clients, awards, or credentials. Use the TODO(nabih) marker for anything the owner must supply.
- A section whose content array is empty must not render at all (no empty headings, no "coming soon").
- Do not use stock photos, robots, brains, circuit boards, sparkles, glowing nodes, or neon gradients.
- Do not use third-party company logos (Microsoft, Google, Anthropic, OpenAI). Product names in plain text are fine.
- Accessibility: WCAG 2.2 AA. Every interactive element is keyboard reachable with a visible focus ring.
- Mobile first. Test every component at 375 px, 768 px, and 1280 px.
- Respect prefers-reduced-motion. No animation longer than 300 ms.
- No cookies, no cookie banner, no third-party trackers. Analytics is Cloudflare Web Analytics only.
- Do not add a dependency that is not listed in SPEC.md Section 3 without asking.
- Use the design tokens in SPEC.md Section 5. Do not introduce new colors or fonts.
- Keep components small and named for what they show (Hero, LevelsDiagram, TalkRequestForm).
```

---

## 3. Tech stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Framework | Next.js, latest stable, App Router | `output: 'export'` in next.config for a static site |
| Language | TypeScript, strict | |
| Styling | Tailwind CSS, latest stable | Tokens from Section 5 in the Tailwind theme |
| Fonts | `next/font/google`: Newsreader and Inter | Self-hosted at build time, no Google Fonts request at runtime |
| Icons | `lucide-react` | Use sparingly. Line icons only |
| Forms | Formspree, called with `fetch` | Endpoints in environment variables (Section 4) |
| Booking | Google Calendar appointment schedule or Calendly | Opened as an external link (new tab), not embedded |
| Hosting | Cloudflare Pages, free plan | Builds from the GitHub repository on every push to `main` |
| Analytics | Cloudflare Web Analytics | Cookieless. One script tag in the root layout |
| Domain | prolepticadvisory.com, registered at Porkbun | Pointed to Cloudflare Pages (Section 14) |
| Email | Google Workspace | MX, SPF, and DKIM records must be preserved when DNS changes |

Allowed dev dependencies: `eslint`, `prettier`, `prettier-plugin-tailwindcss`, `@axe-core/cli` or `pa11y` for accessibility checks. Nothing else without asking.

---

## 4. Environment variables

Create `.env.example` with these keys and empty values. The real values go in `.env.local` (not committed) and in Cloudflare Pages settings.

| Variable | Purpose | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL | `https://prolepticadvisory.com` |
| `NEXT_PUBLIC_FORM_SCORECARD` | Formspree endpoint for scorecard submissions | `https://formspree.io/f/xxxxxxx` |
| `NEXT_PUBLIC_FORM_TALK` | Formspree endpoint for talk requests | `https://formspree.io/f/yyyyyyy` |
| `NEXT_PUBLIC_FORM_CONTACT` | Formspree endpoint for the contact form | `https://formspree.io/f/zzzzzzz` |
| `NEXT_PUBLIC_BOOKING_URL_REVIEW` | Booking page for the free 30-minute scorecard review | Calendar booking link |
| `NEXT_PUBLIC_BOOKING_URL_TALK` | Booking page for a call about a talk | Calendar booking link |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` | Cloudflare Web Analytics token | |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public contact email | `nabih@prolepticadvisory.com` |
| `NEXT_PUBLIC_LINKEDIN_URL` | LinkedIn profile URL | |

If a form endpoint is missing, the form shows: "This form is not connected yet. Email us at {contact email}." and the build prints a warning. It must not crash.

---

## 5. Design system

### 5.1 Colors

| Token | Hex | Use |
| --- | --- | --- |
| `ink` | `#0F1B2D` | Headlines, logo, primary buttons, dark sections |
| `slate` | `#4A5A6E` | Body text on light backgrounds, captions, eyebrow labels |
| `paper` | `#F7F5F0` | Page background, text on dark sections |
| `coral` | `#D9644A` | The dot motif, small accents, focus ring, link underline |
| `mist` | `#E4E8EE` | Dividers, table row fills, card borders |
| `white` | `#FFFFFF` | Cards on paper background |

Rules:

- Ink and Paper do 90% of the work. Coral appears at most once or twice per screen.
- Never use coral for body text or text under 24 px (contrast is too low on paper).
- Primary button: ink background, paper text. Hover: slate background. Secondary button: transparent background, ink 1.5 px border, ink text.
- Links in body text: ink text with a coral underline (2 px, offset 3 px).
- Focus ring: 2 px coral outline, 2 px offset, on every interactive element.

### 5.2 Typography

| Style | Font | Size desktop / mobile | Weight | Line height |
| --- | --- | --- | --- | --- |
| Display (hero H1) | Newsreader | 60 / 40 px | 500 | 1.1 |
| H2 | Newsreader | 40 / 30 px | 500 | 1.15 |
| H3 | Newsreader | 26 / 22 px | 500 | 1.25 |
| Body large | Inter | 20 / 18 px | 400 | 1.6 |
| Body | Inter | 18 / 17 px | 400 | 1.6 |
| Small | Inter | 15 px | 400 | 1.5 |
| Eyebrow | Inter | 13 px, uppercase, letter-spacing 0.18em | 600 | 1.4 |

- Text measure: max 68 characters per line for paragraphs.
- Eyebrow labels mirror the "ADVISORY" style in the logo: small, spaced capitals in slate, with a 6 px coral dot before them.

### 5.3 Layout and spacing

- 8 px spacing grid.
- Content max width 1120 px, centered, with 24 px side padding on mobile and 32 px on desktop.
- Section vertical padding: 112 px desktop, 72 px mobile.
- Border radius: 6 px for buttons and inputs, 12 px for cards.
- No drop shadows, except a 1 px mist border on cards.

### 5.4 Signature motif: the forward dot

The brand's one visual idea is a small coral dot placed just ahead of something, meaning "arriving early". Use it:

- After the final letter of the logo wordmark.
- Before every eyebrow label.
- As the bullet marker in feature lists (8 px coral dot instead of a disc).
- At the right end of the thin horizontal line in the hero (Section 7.1).

Do not use it anywhere else.

### 5.5 Motion

- Sections fade up 12 px over 250 ms when they first enter the viewport. Once only.
- No parallax, no auto-playing carousels, no animated counters.
- Disable all motion when `prefers-reduced-motion: reduce`.

### 5.6 Logo

The approved logo exists as PNG files today. The owner places them in `public/brand/` with these names:

| File | Use |
| --- | --- |
| `logo-primary.png` | Horizontal logo on paper backgrounds (header) |
| `logo-reverse.png` | Horizontal logo on ink backgrounds (footer, speaking band) |
| `logo-black.png` | One color version, for print and documents |
| `logo-square.png` | Social avatars and Open Graph fallback |
| `monogram.png` | Open-bowl "P" with coral dot, on paper |
| `favicon-512.png` | Monogram in paper on an ink square |
| `favicon-32.png`, `favicon-16.png` | Browser tab icons |

The approved design: "Proleptic" in a high-contrast serif, ink #0F1B2D. A coral #D9644A dot sits just after the final "c", raised above the x-height. "ADVISORY" sits underneath in small, widely spaced sans serif capitals, slate #4A5A6E, centered under the wordmark. The monogram is a geometric "P" whose bowl opens to the right, with the coral dot centered in the opening.

Build requirements:

- The PNGs have solid backgrounds. Crop each one tightly to the artwork and export transparent versions with a margin equal to 10% of the logo height. Keep the originals untouched in `brand-source/`.
- Generate `favicon.ico` (16 and 32), `apple-touch-icon.png` (180), and `icon-512.png` from the favicon PNGs.
- Build a `Logo` component with props `variant: 'light' | 'reverse'` and `size: 'sm' | 'md' | 'lg'` (header height 36 px on desktop, 30 px on mobile). It renders the PNG at 2x resolution with correct width and height to avoid layout shift. Alt text: "Proleptic Advisory".
- When SVG versions are supplied later (`logo-primary.svg`, `logo-reverse.svg`, `monogram.svg`), the `Logo` component switches to them without changing any page code.
- Never redraw, recolor, or re-typeset the logo in code. Never place the logo on a background other than paper, white, or ink.

### 5.7 Imagery

- One real headshot of Nabih on the About page and in the "Why Proleptic" section. Path `public/images/nabih.jpg`. Until supplied, show a neutral mist-colored rectangle with the monogram centered.
- One simple SVG illustration: the four AI levels diagram (Section 7.1, block 4), drawn in code.
- No other images in version 1.

---

## 6. Site map and navigation

| Path | Page | Primary audience |
| --- | --- | --- |
| `/` | Home | Executives |
| `/scorecard` | AI Maturity Scorecard | Executives |
| `/speaking` | Book a free talk | Program chairs and event hosts |
| `/about` | About Nabih and the firm | Both |
| `/contact` | Contact | Both |
| `/privacy` | Privacy policy | Both |
| `404` | Not found | Both |

**Header (sticky, paper background, 1 px mist bottom border after scrolling):**
Logo (links home) on the left. Links on the right: Scorecard, Speaking, About. Primary button: "Book a call" (opens `NEXT_PUBLIC_BOOKING_URL_REVIEW` in a new tab). On mobile, links collapse into a menu button with an accessible slide-down panel.

**Footer (ink background, paper text):**
Reverse logo. Tagline "Act before the future arrives." Contact email. LinkedIn link. Service area line: "Serving companies in Miami-Dade, Broward, and Palm Beach counties." Links: Scorecard, Speaking, About, Contact, Privacy. Copyright line: "© 2026 Proleptic Advisory" (TODO(nabih): change to "Proleptic Advisory LLC" once the LLC is formed).

---

## 7. Page requirements and copy

The full page copy lives in `content/site.ts`, which mirrors Section 7 of the owner's original specification. Text in `[TODO(nabih): ...]` stays as a TODO marker until the owner supplies it.

Summary of pages:

- **Home (`/`)**: hero, the AI gap (stat with source), four levels diagram, how we work (three steps), what we build (six cards), why Proleptic, results (hidden until real case studies exist), speaking band, final call to action.
- **Scorecard (`/scorecard`)**: ten yes-or-no questions, one per screen, Y and N keys, 200 ms auto-advance, state in memory only. Scores 0 to 3 map to Level 1, 4 to 6 to Level 2, 7 to 8 to Level 3, 9 to 10 to Level 4. The result screen shows the score, the levels diagram with the user's level highlighted, a description, three next steps, a booking button, and a lead form with hidden fields (score, level, q1 to q10, page URL).
- **Speaking (`/speaking`)**: hero, what members get, run of show table, good fit tags, logistics, host quotes (only with permission), request form at `#request`.
- **About (`/about`)**: headshot and intro, experience (hidden until supplied), credentials (hidden until supplied), how I work, the name, calls to action.
- **Contact (`/contact`)**: three option cards and a contact form (message up to 2000 characters).
- **Privacy (`/privacy`)**: plain-language policy under 600 words. An attorney reviews it before launch.
- **404**: "This page arrived too early." with Home and Scorecard buttons.

---

## 8. Components

Build these as separate files in `components/`:

`Logo`, `Header`, `MobileMenu`, `Footer`, `Button` (primary, secondary, onDark), `Eyebrow`, `Section` (handles padding, background, fade-in), `DotList`, `StatCallout`, `LevelsDiagram` (accepts an optional `highlight` level), `StepCards`, `FeatureGrid`, `CaseStudies`, `HostQuotes`, `Scorecard` (state machine: intro, question, result), `ScorecardResult`, `TalkRequestForm`, `ContactForm`, `ScorecardLeadForm`, `FormField` (label, input, error message, aria wiring), `RunOfShowTable`, `Headshot`.

All forms share one `submitToFormspree(endpoint, data)` helper with a 10-second timeout, a loading state on the button ("Sending..."), and accessible error messages announced through `aria-live="polite"`.

---

## 9. Content file

`content/site.ts` exports one typed object. Suggested shape:

```ts
export const site = {
  brand: { name, tagline, email, linkedin, serviceArea, copyright },
  nav: [...],
  home: { hero, problem, levels, howItWorks, whatWeBuild, whyProleptic, speakingBand, finalCta },
  caseStudies: [] as CaseStudy[],
  hostQuotes: [] as HostQuote[],
  scorecard: { intro, questions, levels, leadForm },
  speaking: { hero, benefits, runOfShow, goodFitFor, logistics, form },
  about: { intro, achievements, credentials, howIWork, nameNote },
  contact: {...},
  privacy: {...},
  notFound: {...},
} as const;
```

Add a script `npm run todos` that scans `content/` and `components/` for `TODO(nabih)` and prints each one with its file and line. The production build prints the count as a warning but does not fail.

---

## 10. SEO and metadata

- Per-page `title` and `description` as listed in Section 7.
- Canonical URL on every page from `NEXT_PUBLIC_SITE_URL`.
- Open Graph and Twitter card tags. Default image `public/og-image.png` (1200 by 630 px): ink background, reverse logo, tagline. Generate a placeholder version in code until the owner supplies a final one.
- JSON-LD on the home page: `ProfessionalService` with name, url, email, areaServed (Miami-Dade County, Broward County, Palm Beach County, Florida), founder (Person: Nabih Sabeh), and sameAs (LinkedIn).
- `sitemap.xml` and `robots.txt` generated at build time.
- One H1 per page. Headings in order without skipping levels.
- Descriptive link text. No "click here".

---

## 11. Accessibility (WCAG 2.2 AA)

- Color contrast 4.5:1 for body text, 3:1 for large text and interface elements. Coral is never used for text under 24 px.
- Skip link "Skip to content" as the first focusable element.
- All form inputs have visible labels (not placeholder-only), required markers, and error messages linked with `aria-describedby`.
- The scorecard is fully usable with keyboard only and announces "Question 3 of 10" to screen readers.
- The mobile menu traps focus while open and closes with Escape.
- All images have meaningful alt text. The logo's alt text is "Proleptic Advisory".
- Target size at least 24 by 24 px for every clickable element. Buttons at least 44 px tall on mobile.
- Run `axe` or `pa11y` on every page before each milestone is marked done. Zero serious or critical issues.

---

## 12. Performance

- Static export. No client JavaScript on pages that do not need it. Only the scorecard, forms, mobile menu, and fade-in observer are client components.
- Fonts subset to Latin, `display: swap`.
- Headshot served as optimized WebP or AVIF at 2 sizes, with width and height set to prevent layout shift.
- Total JavaScript on the home page under 100 KB compressed.
- No layout shift: Cumulative Layout Shift under 0.05.

---

## 13. Analytics and lead handling

- Cloudflare Web Analytics script in the root layout, using `NEXT_PUBLIC_CF_ANALYTICS_TOKEN`. It sets no cookies.
- Every form submission goes to Formspree, which emails it to the owner's address.
- Phase 2 (not in this build): connect Formspree to the "Leads and Clients" database in the owner's Notion workspace through Zapier or Make.

---

## 14. Deployment

1. Push the project to a private GitHub repository named `proleptic-advisory-site`.
2. In Cloudflare, create a Pages project connected to the repository. Build command `npm run build`. Output directory `out`.
3. Add every environment variable from Section 4 in the Cloudflare Pages settings.
4. Connect the custom domain `prolepticadvisory.com` and `www.prolepticadvisory.com` following Cloudflare Pages custom domain instructions. Redirect `www` to the apex domain.
5. Before changing any DNS, write down the current Google Workspace MX, SPF (TXT), DKIM (TXT), and verification records. Confirm they still exist after the change. Send a test email to and from the new address.
6. Turn on Cloudflare Web Analytics for the site and copy the token into the environment variable.
7. Confirm HTTPS works on both the apex and `www` domains.

---

## 15. Milestones and acceptance criteria

Build one milestone at a time. Do not start the next until the owner approves.

**Milestone 1: Foundation and home page.** Accepted when the home page matches Section 7.1 at 375, 768, and 1280 px, there are no console errors, and `npm run build` succeeds.

**Milestone 2: Scorecard.** Accepted when all 11 possible scores (0 to 10) map to the right level, the flow works by keyboard only, the form submits to Formspree (or shows the "not connected" message), and nothing is stored in the browser.

**Milestone 3: Speaking, About, Contact.** Accepted when all three forms validate, submit, and show success and error states, and empty TODO lists do not render.

**Milestone 4: Privacy, 404, SEO.** Accepted when every page has a unique title and description, and the sitemap lists all pages.

**Milestone 5: Quality check and launch.** Lighthouse mobile scores of 95 or higher on all pages, zero serious axe issues, CLS under 0.05. Deployed to Cloudflare Pages on prolepticadvisory.com with Google Workspace email still working. Accepted when the owner submits each form on the live site and receives the email, and `npm run todos` shows only items the owner has chosen to defer.

---

## 16. Out of scope for version 1

Blog or insights section, CMS, pricing page, chatbot, newsletter signup, client logos, testimonials (until real ones with permission exist), multiple languages, user accounts, Notion integration (Phase 2).

---

## 17. What the owner (Nabih) supplies

| Item | Needed by |
| --- | --- |
| Logo PNG files (done, November 27, 2026) | Milestone 1 |
| SVG versions of the logo from the designer | Milestone 5 (PNGs work until then) |
| Professional headshot | Milestone 3 |
| 3 to 5 achievements with numbers, approved by employer | Milestone 3 |
| Certifications and education | Milestone 3 |
| Formspree account and three form endpoints | Milestone 2 |
| Booking links for the review and for talk calls | Milestone 2 |
| Business email address (Google Workspace) | Milestone 4 |
| LinkedIn profile URL | Milestone 1 |
| Attorney review of the privacy policy | Before launch |
| Real case studies and host quotes, with written permission | After the first pilots and talks |

---

Note: this copy of SPEC.md summarizes Section 7 (page copy). The exact approved copy is implemented in `content/site.ts`. Replace this file with the owner's original if the full text of Section 7 is needed for reference.
