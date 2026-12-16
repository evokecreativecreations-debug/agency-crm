# EvokeFlow · zero-budget preview launch

## Current hosting — Netlify Free (deployed 16 December 2026)

The CRM is live at **https://evokeflow-crm.netlify.app**, deployed from `main` at commit `3474f50`.

- **Why not Render:** Render asked for a billing card before creating even the Free web service (and before using a Blueprint). That breaks the cost boundary below, so no Render resource was created. `render.yaml` is kept for reference only and is not in use.
- **Why a separate Netlify account:** the marketing website already runs on Netlify under the `evokecreativecreations-debug` team. Free-plan credits (300/month) are shared across a team, and when they run out Netlify pauses the team's projects. The CRM therefore runs in its own Free team so it can never take the public website offline. Netlify's Free plan permits commercial use. No billing card was added.
- **Netlify settings:** project `evokeflow-crm`, branch `main`, build `npm run build`, publish `.next`, Node 22, Next.js runtime detected automatically. **Builds are stopped** (no automatic deploy on push; each production deploy costs 15 credits). Production is public; Deploy Previews are private to the Netlify team.
- **Environment variables set:** `NODE_VERSION`, `CRM_TIME_ZONE`, `NEXT_PUBLIC_SUPABASE_URL`, `WEBSITE_ORIGIN`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (secret), `INQUIRY_API_SECRET` (secret, newly generated — the old `.env.local` placeholder was not used), and `SECRETS_SCAN_OMIT_KEYS=NEXT_PUBLIC_SUPABASE_ANON_KEY` (the anon key is public by design and is embedded in browser code). Resend: `RESEND_API_KEY` (secret), `RESEND_FROM_EMAIL`, `RESEND_REPLY_TO` set on 16 December and redeployed at `f0033f8`. Google: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (secret), `GOOGLE_REDIRECT_URI` set; Gmail connected and synced on 16 December. Testing-mode Gmail access expires every 7 days: reconnect via `/api/gmail/auth` while signed in. Not yet set: `LANDING_ORIGIN`.
- **Env var pitfall found:** two values had been pasted with a leading `=` (anon key → login "Invalid API key"; service-role key → Gmail save failed). Both re-entered. When pasting from `.env.local`, copy only the part after `KEY=`.
- **Deviation from step 4 below:** the service-role key and inquiry secret were added at first deploy, per the 16 December handoff. Website capture is therefore enabled server-side; the website form is not connected yet.
- **Supabase Auth:** Site URL set to `https://evokeflow-crm.netlify.app`; the only redirect URL is `https://evokeflow-crm.netlify.app/reset-password`. Public signup and anonymous sign-ins confirmed off.
- **Verified:** `/api/health` returns `{"status":"ok"}` anonymously; `/dashboard` redirects to `/login` without a session; the owner signed in successfully on the live site.
- **Still to verify:** PDF download on Netlify (fonts are bundled via `outputFileTracingIncludes`), the full lead → payment flow with test data, and the iPhone checks below.

To deploy a new version: Netlify → `evokeflow-crm` → Deploys → **Trigger deploy**. If Netlify will not deploy while builds are stopped, set Build status to Active for that one deploy, then set it back to Stopped.

Prepared 3 November 2026; live activation verified 4 November 2026. This is a private agency workspace with a public demo-request landing page, not a self-service multi-business SaaS release.

## Ready in this repository

- EvokeFlow login/sidebar identity, app icons, iPhone icon, manifest and offline branding.
- Existing follow-up, Today, quotation and invoice/PDF code with isolated regression coverage.
- Buildless demo-request landing page in `marketing/evokeflow/dist`. It uses sample data and prepares an email to `evokecreativecreations@gmail.com`; it does not send or store enquiries automatically.
- `render.yaml`: one explicitly Free Node web service, plus one free static site. Automatic deployment is off so pending database work is not silently released with a Git push.
- `npm run launch:check`: local configuration check; `-- --url https://YOUR-ACTUAL-CRM-HOST` adds anonymous HTTP checks; `-- --database` makes read-only schema/auth-setting checks and requests no business records.

## Cost boundary

Do not add a billing card, start a paid trial, select a paid instance, add a paid database/disk or buy a domain. Review the account's existing billing state before deploying. Free compute alone does not guarantee a zero bill if the account already has a payment method and billable overages. If a no-billing state cannot be confirmed, stop before resource creation.

Render Free sleeps after 15 minutes idle; the next request can take about a minute to start. It has monthly quotas and no production uptime promise. Use it only as a demo/limited pilot; do not promise always-on availability. Supabase remains the existing database/storage, not Render's expiring free database. Supabase Free can pause for low activity and does not include automatic backups. No full-record backup was exported in this session: automatic privacy review blocked that optional export. The reviewed migration ran in one transaction, with aggregate counts/balances checked before/after and no business-record deletion. An owner-controlled backup remains a separate operation; never commit it to Git.

References: [Render Free](https://render.com/docs/free), [Render Next.js](https://render.com/docs/deploy-nextjs-app), [Render Blueprint](https://render.com/docs/blueprint-spec), [Supabase pricing](https://supabase.com/pricing). Vercel Hobby is restricted to personal, non-commercial use: [Vercel Hobby](https://vercel.com/docs/plans/hobby).

## Verified activation — 4 November 2026

The owner-approved follow-up/quotation/billing SQL was applied successfully to the existing Free project. Live schema/auth preflight passes; anonymous access to the two new user-invoked functions is denied. Existing record counts and invoice/payment totals remain unchanged. The authenticated Today and Quotations views load successfully. Public signup is disabled, production GitHub auto-deploy is off, and automatic preview branching is off. The new migration was applied manually; do not rerun it. Keep automatic production deployment off until historical migration-ledger reconciliation is reviewed.

## Remaining release checks — complete before CRM pilot access

1. The follow-up/billing migration is already applied. Do not rerun it, reset the database or replay historical migrations. Review migration-history reconciliation before ever restoring GitHub production auto-deploy. See `supabase/README.md`.
2. Keep public signup disabled in Supabase Auth. The final read-only settings check confirmed `disable_signup: true`. There is no organization/tenant isolation: every invited agency teammate must be trusted to access this agency's shared records. Do not invite unrelated businesses into this database. Use the public sample preview for sales demos.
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
