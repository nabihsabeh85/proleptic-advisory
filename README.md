# Proleptic Advisory website

Static marketing site for prolepticadvisory.com: an AI consultancy offering AI solutions, training and enablement, and support to organizations worldwide. Built with Next.js (App Router, static export), TypeScript in strict mode, and Tailwind CSS. The build specification is in [SPEC.md](SPEC.md).

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in the values you have; every key is optional locally
npm run dev                  # http://localhost:3000
```

To check the production build the way Cloudflare Pages serves it:

```bash
npm run build                # writes the static site to out/
npm run preview              # serves out/ at http://localhost:4821
```

## Environment variables

See `.env.example`. All keys start with `NEXT_PUBLIC_` and are inlined at build time.

| Variable                                                 | What it does                               | If missing                                                                     |
| -------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`                                   | Canonical URL, sitemap, Open Graph         | Falls back to `https://prolepticadvisory.com`                                  |
| `NEXT_PUBLIC_FORM_SCORECARD`, `NEXT_PUBLIC_FORM_CONTACT` | Formspree endpoints                        | The form shows "This form is not connected yet" and the build prints a warning |
| `NEXT_PUBLIC_BOOKING_URL_REVIEW`                         | Calendar booking link (opens in a new tab) | Buttons link to `/contact`                                                     |
| `NEXT_PUBLIC_CF_ANALYTICS_TOKEN`                         | Cloudflare Web Analytics                   | The script is not rendered                                                     |
| `NEXT_PUBLIC_CONTACT_EMAIL`                              | Public email                               | Falls back to `hello@prolepticadvisory.com`                                    |
| `NEXT_PUBLIC_LINKEDIN_URL`                               | LinkedIn company page                      | The LinkedIn links are hidden                                                  |

## Where things live

- `content/site.ts`: every word on the site. Components never hard-code copy.
- `components/`: small components named for what they show (`Hero`, `StatsBand`, `CaseStudyDetail`, `ServicePageLayout`, and so on).
- `app/`: routes. `/`, `/solutions`, `/training`, `/support`, `/case-studies`, `/scorecard`, `/about`, `/contact`, `/privacy`, plus the 404 page, sitemap, and robots.
- `lib/`: environment access, form submission (`submitToFormspree`), scorecard scoring, metadata helpers.
- `brand-source/`: untouched original logo PNGs. `public/brand/` holds the processed, transparent versions.
- Service pages (`/solutions`, `/training`, `/support`) share `ServicePageLayout` and are driven entirely by their `ServicePage` objects in `content/site.ts`.

## Things the owner supplies

Search for open items at any time:

```bash
npm run todos
```

- **Logo files.** Replace the PNGs in `brand-source/` and run `npm run logo`. This crops each logo, makes the background transparent, writes `public/brand/`, regenerates `favicon.ico`, `apple-touch-icon.png`, `icon-512.png`, and the logo dimensions in `lib/logo-assets.json`. When SVG versions arrive, drop `logo-primary.svg`, `logo-reverse.svg`, and `monogram.svg` into `public/brand/` and run `npm run logo`; the `Logo` component then uses them.
- **Open Graph image.** `npm run og` writes a placeholder `public/og-image.png`. Replace the file with final artwork when ready.
- **Photography.** `public/images/*-800.webp` and `*-1600.webp` are Unsplash photos (free license; credits in `content/site.ts` under `photos`). Swap any of them by replacing both sizes and updating the `photos` entry.
- **Case studies.** The `caseStudies` array in `content/site.ts` holds the five published engagements. Client names are withheld; edit or add entries there.

## Checks

```bash
npm run lint
npm run typecheck
npm test            # scorecard scoring for all scores from 0 to 10
npm run format:check
npm run build
npm run preview     # in a second terminal, then:
npm run a11y        # pa11y (axe + htmlcs) on every page at 375 and 1280 px
```

`npm run a11y` uses Google Chrome. Set `CHROME_PATH` if it is not at `/usr/local/bin/google-chrome`.

## Deploying

See [DEPLOY.md](DEPLOY.md).
