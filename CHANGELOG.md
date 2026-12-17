# Changelog

All notable changes to this project are recorded here, one entry per completed step. Newest entries at the top.

---

## [Unreleased] — Phase 2: Authentication
**Status:** Complete, pending Rameez's review
**Date:** 2026-08-12

### Added
- `features/auth/AuthContext.tsx` — `AuthProvider`, syncs with Supabase auth state (initial session + `onAuthStateChange`)
- `features/auth/useAuth.ts` — `useAuth()` hook, exposes `user`, `session`, `isLoading`, `signOut`
- `lib/supabase/middleware.ts` — session refresh helper used by route protection
- `proxy.ts` (project root) — route protection; redirects unauthenticated visitors away from protected dashboard paths to `/login`, and signed-in users away from `/login` to `/dashboard`. Named `proxy.ts` per Next.js 16's renamed `middleware.ts` convention.
- `app/(auth)/layout.tsx` — centered, sidebar-free layout for auth pages
- `app/(auth)/login/page.tsx` — email/password login form using existing Input/Button design-system components
- `app/(dashboard)/dashboard/page.tsx` — minimal protected page confirming the auth flow end-to-end (shows the signed-in user's email)
- `components/layout/UserMenu.tsx` — now shows the real logged-in user and performs a real sign-out (was placeholder UI in Phase 1)
- `app/layout.tsx` — wrapped children with `<AuthProvider>` (minimal necessary change, nothing else touched)

### Notes
- No architecture, schema, or folder-structure changes — `features/auth/` follows the exact same feature-based pattern already used by every other module.
- Session persistence handled by Supabase's cookie-based SSR auth (`@supabase/ssr`), refreshed on every request via `proxy.ts`.
- Loading state: `AuthProvider` exposes `isLoading` for the initial session check; used by consuming components as needed.
- Verified with a clean production build (zero errors, zero warnings) — routes `/login` and `/dashboard` both build successfully.
- Requires a real Supabase project connected via `.env.local` to actually sign in (see Phase 0 setup) — not yet confirmed live by Rameez.

---

## [Unreleased] — Phase 0.5: Design System Foundation
**Status:** Complete, pending Rameez's review
**Date:** 2026-08-12

### Added
- Design tokens in `app/globals.css`: color palette, pipeline-stage colors, type scale variables, radius scale, shadow tokens, focus-ring style, reduced-motion support
- `components/ui/`: Typography, Button, Input, Textarea, Card, Badge, Table, Skeleton, Spinner, EmptyState, Dialog, PageHeader
- `components/layout/`: Sidebar (responsive, drawer on mobile), TopNav (hamburger + notification bell UI + account avatar), DashboardShell (combines both)
- `lib/utils.ts`: `cn()` helper for safe Tailwind class merging
- `/style-guide` and `/style-guide/layout-preview` — internal-only showcase pages, not business features
- `DESIGN_SYSTEM.md` — full documentation of every token and component
- Dependencies added: `lucide-react`, `clsx`, `tailwind-merge`, `class-variance-authority`

### Notes
- No business features implemented — every component here is generic/reusable.
- Verified with a clean production build (`next build`, zero errors) and manual page-load checks (all routes return HTTP 200).
- Architecture, schema, and folder structure remain exactly as frozen in Blueprint v2 — all additions live inside already-approved folders (`components/ui`, `components/layout`, `app/`).

---

## [Unreleased] — Phase 0: Foundation Setup
**Status:** Complete
**Date:** 2026-08-12

### Added
- Project scaffolding (Next.js + TypeScript + Tailwind CSS)
- Approved folder structure (`app/`, `features/`, `components/`, `lib/`, `types/`)
- Supabase client setup (browser + server) — connection placeholders, not yet linked to a live project
- PWA foundation: manifest, iOS meta tags, service worker registration
- Environment variable template (`.env.local.example`)
- `PROJECT.md`, `CHANGELOG.md`, `TASKS.md` governance files

### Notes
- No business features (Inquiries, Leads, Clients, etc.) are implemented yet.
- Foundation must be verified working before Phase 1 (Authentication) begins.

---

## [Blueprint v2] — Architecture Approved & Frozen
**Date:** 2026-08-12

### Added to Blueprint
- Messages module (email conversation history + replies)
- Notifications table + notification center
- Activity Log system (shared by dashboard feed + client timeline)
- Services catalog table
- File Management module + Supabase Storage plan
- Dashboard Analytics (monthly revenue, outstanding revenue, conversion rate)
- Client Activity Timeline
- Quick Actions section on dashboard

### Decision
- Architecture, database schema, and folder structure are now **frozen**. Future changes require explicit approval.

---

## [Blueprint v1] — Initial Blueprint Created
**Date:** 2026-08-12

### Added
- Software Requirements Specification (SRS)
- Initial database schema: inquiries, leads, clients, projects, tasks, revisions, invoices, payments
- ER diagram, application flow diagram
- Folder structure, API plan, text-based UI wireframes
- PWA requirements checklist
- Development checklist / phase roadmap

## CRM security, conversion and PWA fixes

- Protected Profile, Settings and Notifications and retained refreshed session
  cookies through redirects.
- Added authenticated Gmail auth/callback/sync checks, user-bound HttpOnly OAuth
  state verification, refresh-token preservation, and POST-only sync.
- Added an explicit login check before outbound email operations.
- Restricted login redirects to the CRM origin.
- Isolated email HTML in a sandbox with scripts, same-origin access and remote
  resources disabled by sandbox/CSP.
- Corrected fresh database setup order without renaming existing migration
  versions; moved the clients setup into migrations with guarded policies.
- Added a transactional inquiry-to-lead RPC that reuses an existing lead and
  rolls back all changes on failure. Requires the new database migration.
- Replaced the foundation homepage with a dashboard redirect; updated PWA start
  URL, manifest scope, viewport and service-worker registration/cache headers.
- Added a public offline page; kept private CRM/API data out of offline caches.
- Fixed invoice form initialization and the Payments JSX lint error.
- Added 24 isolated regression tests, including real PostgreSQL migration,
  rollback and RLS checks. No live database records changed during these tests.

The conversion function was applied to the existing Supabase project with Rameez's approval. SQL execution succeeded; no existing records or table columns were changed.
Remaining: verify real iPhone installation and authenticated flows on staging.


## Modern workspace UI — 2026-10-21

- Refreshed shared light/dark tokens, cards, tables, buttons and page headers.
- Added grouped navigation, a cleaner single-row header and a theme switch.
- Refined the dashboard's metric hierarchy, financial overview and work progress.
- Made mobile metrics compact and improved drawer keyboard/focus behavior.
- Corrected theme contrast in primary/secondary actions and project badges.
- Replaced the old layout placeholder with a labelled, sample-data design preview.
- Preserved existing routes, database operations and authentication behavior.

## 2026-10-21 — Follow-ups, Today and quotation/PDF billing

Implemented locally, pending the separately reviewed live database update:

- Personal lead next-action reminders, completion/cancellation/rescheduling and
  last-contact tracking; deduplicated notification-bell alerts while CRM is open.
- Today screen with overdue/today follow-ups, task/project deadlines and balances
  from actual payments. Added Today and Quotations navigation.
- Lead/client quotations with service catalog items, discounts, tax, requested
  advance, validity, notes and terms; guarded accepted-quote conversion to one
  draft invoice with retry-safe linking and server-side totals/numbering.
- Itemised invoice editor and private authenticated PDF downloads, including
  old invoice support and bundled fonts for Vercel. Removed inactive settings
  toggles that claimed email delivery without an implementation.
- Dialog scrolling/focus handling for longer mobile billing forms. Public sample
  preview at /style-guide/workflow-preview contains no live records.
- Updated Next.js and its lint configuration to 16.4.2 and patched compatible
  transitive runtime dependencies. Runtime npm audit is clean. Five high-severity
  dev-only audit entries remain in the upstream eslint-config-next/fast-glob/
  micromatch/braces chain; npm's proposed forced downgrade was not applied.
- No website integration, deployment, actual email delivery or closed-app push.

Validation: isolated PostgreSQL migration/RLS/ownership/rollback/numbering tests,
PDF generation and multipage visual inspection, production build, TypeScript,
ESLint and browser layout/form checks. See supabase/README.md for activation,
operation and remaining staging/iPhone checks.


## 2026-11-03 — Zero-budget preview launch preparation

- Applied EvokeFlow identity to login/sidebar, app metadata, favicon, install icons and offline screen; excluded the private CRM from indexing.
- Added a free Render Blueprint for the existing Next.js CRM and a separate static demo-request landing, with automatic deployments disabled. Vercel configuration remains portable; no paid service or account change was made.
- Added a configuration/schema/HTTP preflight and liveness endpoint without reading business records or applying live migrations.
- Included the portable branded landing source, with sample data, honest preview/access messaging and deployment-origin stamping.
- Refreshed public offline asset cache version and verified old CRM caches are removed without touching other apps.
- Live database activation, signup-setting verification, public hosting, physical iPhone checks and separate-business isolation remain rollout work.
- Fixed the observed Supabase Preview failure caused by duplicate project-file policies; a new PostgreSQL test verifies retries preserve restrictive existing policy definitions. No live SQL was executed.

### 4 November activation verification

- Applied the explicitly owner-approved follow-up/quotation/billing SQL successfully to the existing Free Supabase project. Counts and invoice/payment aggregates were preserved; no existing business records were deleted.
- Verified public signup is disabled, anonymous function execution is denied, and the authenticated Today/Quotations views load.
- Kept GitHub production auto-deploy off to avoid replaying manually applied migrations; paid automatic branching is off. See supabase/activation-notes.md.

## 2026-12-16 — Free Netlify deployment

- Deployed the CRM to Netlify Free at https://evokeflow-crm.netlify.app from `main` (3474f50, Next.js 16.5.2).
- Render was not used: it required a billing card even for the Free web service, which breaks the $0/no-card rule. `render.yaml` is kept but unused.
- The CRM runs in a Netlify account separate from the marketing website, so shared free credits can never pause the public site.
- Builds are stopped (no auto-deploy on push). Production is public; Deploy Previews are private.
- Supabase Auth Site URL now points at the live origin, with `/reset-password` as the only redirect. Public signup confirmed disabled.
- Verified live: anonymous health check, login redirect for `/dashboard`, owner sign-in. PDF download, the full test-data flow, iPhone checks, Gmail and Resend setup are still open (see TASKS.md).
- Docs only: LAUNCH.md, PROJECT.md, TASKS.md and this file. No code, schema or folder changes.

## 2026-12-16 — Reply-To for outgoing CRM emails

- `app/api/messages/send/route.ts`: new optional `RESEND_REPLY_TO`. When set, Resend emails include a Reply-To, so client replies reach the agency Gmail. When unset, behaviour is unchanged.
- Reason: `evokecreativecreations.com` is verified in Resend for sending but has no MX/inbox, so replies to the From address would bounce.
- `.env.local.example`: documented `RESEND_FROM_EMAIL` and `RESEND_REPLY_TO`.
- Checks: `npm run build` (31 routes), `npx tsc --noEmit`, `npm run lint` and `npm test` (38 pass, 0 fail). Live send not yet tested.
- Live: Resend variables set on Netlify and `f0033f8` deployed (builds turned off again; 270 credits left). Health/login/redirect re-checked; `/api/messages/send` rejects anonymous requests (401). A real send needs a Gmail-synced conversation.
- Fixed live login "Invalid API key": the Netlify value of `NEXT_PUBLIC_SUPABASE_ANON_KEY` had a stray leading `=`; re-entered by the owner and redeployed without cache. Verified Supabase accepts the live key.
- `app/api/gmail/callback/route.ts`: the failure log now names the failing step and a short token-free reason (e.g. `token_exchange: invalid_client (401)`), to diagnose the live Gmail connect error. No tokens or secrets are logged.
- Gmail live: added `https://evokeflow-crm.netlify.app/api/gmail/callback` to the existing Google OAuth client (localhost kept; Testing mode unchanged), set the 3 Google variables, fixed a leading `=` in the Netlify `SUPABASE_SERVICE_ROLE_KEY`, redeployed. Owner connected Gmail; first sync fetched and inserted 10 messages.
- 2026-12-17: Outgoing email verified live. The earlier `RESEND_API_KEY` on Netlify was invalid; a new sending-only key (domain `evokecreativecreations.com`) was created and set, then redeployed. A reply from CRM Messages arrived from `hello@evokecreativecreations.com`, and Reply-To routes answers to the agency Gmail.

## 2026-12-17 — Live end-to-end test with TEST data

- Ran the full flow on https://evokeflow-crm.netlify.app with clearly labelled TEST records (no emails sent, no real money):
  - Inquiry "TEST Client (delete me)" added manually → converted to a lead → "Contacted just now" → follow-up reminder for 18 Dec 11:00.
  - Quotation QUO-0001 ($500 item − $50 discount = $450, $200 advance requested) → PDF opened and checked → Sent → Accepted.
  - Converting needs a client and project first (by design): lead → client, project "TEST Logo project (delete me)" created, then "Create invoice" made draft INV-0005 ($450, due 2027-01-31); the quotation locked for editing.
  - Invoice PDF checked (balance due $450). A $200 TEST payment set the invoice to Partially Paid with $250 remaining.
- Finding: a new manual inquiry showed in the list only after reloading the page (data was saved).
- Docs only: TASKS.md and this file. No code, schema or deploy changes.
- Cleanup: all 8 TEST rows (inquiry, lead, follow-up, client, project, QUO-0001, INV-0005, $200 payment) deleted in one transaction from the Supabase SQL Editor by exact IDs, after a read-only preview. Activity log entries were left as the audit trail. Because numbers are max+1, the next real quotation is QUO-0001 and the next invoice INV-0005.

## 2026-12-17 — Website contact form bridge

- The marketing website (separate repo `evokecreative-website`) gets a server-side Netlify Function that forwards contact-form enquiries to this CRM's `/api/inquiries` with `INQUIRY_API_SECRET`, so the secret never reaches the browser. Web3Forms email is unchanged.
- No code change in this repo. The CRM's `WEBSITE_ORIGIN` CORS setting is not involved (server-to-server call).
- Pending: secret on the website's Netlify project, merge of branch `crm-inquiry-bridge`, website deploy, live test.
- Live: `INQUIRY_API_SECRET` replaced with a new key on both Netlify projects (the old value could not be read back). CRM redeployed at 719ae89 and builds stopped again; a wrong key returns 401. Website merged and deployed; a live TEST enquiry arrived with source Website and was deleted.

## 2026-12-17 — Landing page moved to the studio website

- The demo-request landing page from `marketing/evokeflow/dist` was copied into the website repo as `/evokeflow` (branch `evokeflow-landing`, 5cf7c4a) with a working demo form (email + CRM copy). The copy in this repo is kept unchanged as the original; the website version is the one to publish.
- No code change in this repo.
- Live 2026-12-17: landing page merged and deployed on the studio website (49219da) with light, no-library animations. A TEST demo request reached CRM Inquiries and was deleted.
