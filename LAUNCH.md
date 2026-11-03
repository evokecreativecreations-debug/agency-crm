# EvokeFlow · zero-budget preview launch

Prepared 3 November 2026. This is a private agency workspace with a public demo-request landing page, not a self-service multi-business SaaS release.

## Ready in this repository

- EvokeFlow login/sidebar identity, app icons, iPhone icon, manifest and offline branding.
- Existing follow-up, Today, quotation and invoice/PDF code with isolated regression coverage.
- Buildless demo-request landing page in `marketing/evokeflow/dist`. It uses sample data and prepares an email to `evokecreativecreations@gmail.com`; it does not send or store enquiries automatically.
- `render.yaml`: one explicitly Free Node web service, plus one free static site. Automatic deployment is off so pending database work is not silently released with a Git push.
- `npm run launch:check`: local configuration check; `-- --url https://YOUR-ACTUAL-CRM-HOST` adds anonymous HTTP checks; `-- --database` makes read-only schema/auth-setting checks and requests no business records.

## Cost boundary

Do not add a billing card, start a paid trial, select a paid instance, add a paid database/disk or buy a domain. Review the account's existing billing state before deploying. Free compute alone does not guarantee a zero bill if the account already has a payment method and billable overages. If a no-billing state cannot be confirmed, stop before resource creation.

Render Free sleeps after 15 minutes idle; the next request can take about a minute to start. It has monthly quotas and no production uptime promise. Use it only as a demo/limited pilot; do not promise always-on availability. Supabase remains the existing database/storage, not Render's expiring free database. Supabase Free can pause for low activity and does not include automatic backups. Export an owner-controlled backup before applying the pending migration; never commit it to Git.

References: [Render Free](https://render.com/docs/free), [Render Next.js](https://render.com/docs/deploy-nextjs-app), [Render Blueprint](https://render.com/docs/blueprint-spec), [Supabase pricing](https://supabase.com/pricing). Vercel Hobby is restricted to personal, non-commercial use: [Vercel Hobby](https://vercel.com/docs/plans/hobby).

## Release blockers — complete before CRM pilot access

1. Sign in to the correct existing Supabase project. Check whether `supabase/migrations/20261021090000_followups_and_billing.sql` is already applied. The read-only check on 3 November found the new follow-up/quotation schema missing. Apply that file only after review and backup; do not reset the database or rerun historical migrations. See `supabase/README.md`.
2. Disable public signup in Supabase Auth and verify it. The read-only settings check on 3 November returned `disable_signup: false`. There is no organization/tenant isolation: every invited agency teammate must be trusted to access this agency's shared records. Do not invite unrelated businesses into this database. Use the public sample preview for sales demos.
3. Verify the hosting account's free/no-billing state, connect only this GitHub repository and review the two $0 resources. Account creation, repository-access approval and credential transfer require the owner where prompted.
4. Add only `NEXT_PUBLIC_SUPABASE_URL` and the public anon key to the CRM service before building. The private service-role key, Gmail credentials and email provider keys are intentionally omitted. Website capture/email integrations are not part of this launch.
5. After Render issues the actual CRM origin, set that origin as Supabase Auth's Site URL and allow exactly `https://ACTUAL-CRM-ORIGIN/reset-password` as a redirect. Never use a wildcard redirect. Keep public self-signup off.
6. Set `LANDING_ORIGIN` to the actual static-site HTTPS origin if Render's `RENDER_EXTERNAL_URL` is absent, then run its static build again. `scripts/prepare-landing.mjs` stamps canonical/share URLs; no guessed live domain is published in source.
7. Complete one authenticated flow using clearly marked owner-approved test data: lead, follow-up, quotation/PDF, accepted quotation to draft invoice, recorded payment/balance. Check login, logout and reset flow with the owner. No test email is sent automatically.
8. Test on the physical iPhone: Safari login, forms, PDF download, Share → Add to Home Screen, launch icon, reopen session and offline message. Desktop device emulation is not an iPhone installation test.

## Deploy steps once accounts are ready

In Render choose New → Blueprint and the existing `evokecreativecreations-debug/agency-crm` repository/branch `main`. Review `render.yaml` before applying. Stop if any charge or paid resource appears. Supply the two public Supabase settings when prompted. Leave optional private keys unset until separately authorized. Launch the landing page first if the CRM pilot checks are incomplete; it must remain labelled as a preview with demo requests.

The static site builds with `node scripts/prepare-landing.mjs` and publishes `marketing/evokeflow/dist`. The CRM builds with `npm ci --include=dev && npm run build` and starts with `npm run start -- --hostname 0.0.0.0 --port $PORT`. `/api/health` is liveness only; it does not verify the database.

No automatic live migrations, paid jobs, background keep-alive pings, paid APIs, closed-app push or automatic outbound email are configured. Existing marketing website is separate.
