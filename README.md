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
| `NEXT_PUBLIC_CONTACT_EMAIL`                              | Public email                               | Falls back to `nabih@nabihsabeh.com`                                           |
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
- **Photography.** `public/images/*-800.webp` and `*-1600.webp` are Unsplash photos (free license; credits are recorded in `content/site.ts` under `photos` and are not shown on the page). Swap any of them by replacing both sizes and updating the `photos` entry.
- **Case studies.** The `caseStudies` array in `content/site.ts` holds the four published engagements. Client names are withheld; edit or add entries there.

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

## Accounts and services

Everything the site and the company email depend on. Login emails and passwords are deliberately not listed here because this repository is public; keep them in a password manager.

| Service              | What it does                                                                                                                                       | Where to manage it                            |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| **Porkbun**          | Registrar for `prolepticadvisory.com`. Nameservers point to Cloudflare, so DNS is **not** edited at Porkbun.                                       | porkbun.com → Domain Management               |
| **Cloudflare**       | DNS for the domain, and **Cloudflare Pages** hosting (project `proleptic-advisory`, `proleptic-advisory.pages.dev`). Signs in with Google.         | dash.cloudflare.com → `prolepticadvisory.com` |
| **GitHub**           | Source code, `nabihsabeh85/proleptic-advisory`. Every push to `main` deploys to production through Cloudflare Pages.                               | github.com/nabihsabeh85/proleptic-advisory    |
| **Google Workspace** | Company email. `prolepticadvisory.com` is a **secondary domain** on the existing `nabihsabeh.com` Workspace, so there is no separate subscription. | admin.google.com → Account → Domains          |
| **Unsplash**         | Source of the five site photographs (free license, credits in `content/site.ts` under `photos`). No account needed.                                | unsplash.com                                  |

### Email addresses

| Address                  | Type                                                                                                                                                                                                                  |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `nabih@nabihsabeh.com`   | Public contact address on the site and destination for both Formspree forms (since 2026-12-14).                                                                                                                       |
| `@prolepticadvisory.com` | Retired on 2026-12-14: the aliases were removed from the Workspace user. The domain stays verified in Google Workspace and its MX still points to Google, so mail sent to any @prolepticadvisory.com address bounces. |

### DNS records (Cloudflare)

| Type  | Name                | Value                                                      | Purpose                                                                                                                         |
| ----- | ------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| CNAME | `@`                 | `proleptic-advisory.pages.dev` (proxied)                   | Website                                                                                                                         |
| CNAME | `www`               | `proleptic-advisory.pages.dev` (proxied)                   | Website                                                                                                                         |
| MX    | `@`                 | `smtp.google.com`, priority 1                              | Google receives the domain's email                                                                                              |
| TXT   | `@`                 | `v=spf1 include:_spf.google.com ~all`                      | SPF: Google may send for the domain                                                                                             |
| TXT   | `@`                 | `google-site-verification=…`                               | Proves domain ownership to Google. Do not delete.                                                                               |
| TXT   | `google._domainkey` | `v=DKIM1; k=rsa; p=…`                                      | DKIM: Google signs outgoing mail. Generated in admin.google.com → Apps → Gmail → Authenticate email.                            |
| TXT   | `_dmarc`            | `v=DMARC1; p=none; rua=mailto:nabih@prolepticadvisory.com` | DMARC in report-only mode. The report address was retired on 2026-12-14; change it to `nabih@nabihsabeh.com` or reports bounce. |

Porkbun's email forwarding records (`fwd1/fwd2.porkbun.com` MX and the Porkbun SPF) were removed when Google mail was set up.

### Still to set up

- [ ] **Formspree** (formspree.io): two forms, "Website contact" and "Scorecard results", with the restricted domain set to `prolepticadvisory.com`. Put the endpoints in `NEXT_PUBLIC_FORM_CONTACT` and `NEXT_PUBLIC_FORM_SCORECARD`.
- [ ] **Google Calendar appointment schedule**: "30-minute scoping call" on `nabih@nabihsabeh.com`, with Google Meet. Put the booking link in `NEXT_PUBLIC_BOOKING_URL_REVIEW`.
- [ ] **Cloudflare Pages environment variables**: add the values above (Production and Preview), then Deployments → Retry deployment. Delete `NEXT_PUBLIC_FORM_TALK` and `NEXT_PUBLIC_BOOKING_URL_TALK` if present.
- [ ] **Cloudflare Web Analytics**: optional; token goes in `NEXT_PUBLIC_CF_ANALYTICS_TOKEN`.
- [ ] **LinkedIn company page**: optional; URL goes in `NEXT_PUBLIC_LINKEDIN_URL`.
