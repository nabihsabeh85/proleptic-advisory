# Deploying to Cloudflare Pages

Follow SPEC.md Section 14. This is the checklist.

1. Push this project to a private GitHub repository named `proleptic-advisory-site`.
2. In Cloudflare, create a Pages project connected to that repository.
   - Framework preset: none (or Next.js static export)
   - Build command: `npm run build`
   - Output directory: `out`
   - Node version: 20 or newer (set `NODE_VERSION` if needed)
3. Add every variable from `.env.example` in Pages settings (Production and Preview). Real values are never committed.
4. Connect the custom domains `prolepticadvisory.com` and `www.prolepticadvisory.com`, and redirect `www` to the apex domain.
5. **Protect email before changing DNS.** Write down the current Google Workspace records first: MX, SPF (TXT), DKIM (TXT), and any verification TXT records. After the change, confirm each still exists, then send a test email to and from the new address.
6. Turn on Cloudflare Web Analytics for the site and put the token in `NEXT_PUBLIC_CF_ANALYTICS_TOKEN`. Redeploy so the script tag is included.
7. Confirm HTTPS works on both the apex and `www`.
8. Submit each form on the live site (scorecard, talk request, contact) and confirm the emails arrive. The scorecard form includes hidden fields for the score, level, and all ten answers.
9. Run `npm run todos` and confirm only items you chose to defer remain. Have an attorney review `/privacy` before launch.
