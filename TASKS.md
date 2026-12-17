# TASKS.md — Live Roadmap Tracker

Legend: ✅ Done · 🔄 In Progress · ⬜ Not Started

---

## Phase 0 — Foundation Setup ✅
- ✅ Create Next.js project (TypeScript + App Router)
- ✅ Install & configure Tailwind CSS
- ✅ Set up approved folder structure (`app/`, `features/`, `components/`, `lib/`, `types/`)
- ✅ Add Supabase client setup (browser + server) — placeholders, no live project connected yet
- ✅ Add PWA manifest + iOS meta tags + service worker
- ✅ Create `.env.local.example`
- ✅ Create `PROJECT.md`, `CHANGELOG.md`, `TASKS.md`
- ✅ Verify locally: project builds and runs with no errors
- ⬜ **Rameez creates a real Supabase project and provides keys**
- ⬜ **Rameez confirms Phase 0 complete**

## Phase 0.5 — Design System Foundation 🔄
- ✅ Color, typography, spacing, radius, and shadow tokens (`app/globals.css`)
- ✅ Typography components (Display, H1–H3, Body variants, Eyebrow, Caption, Mono)
- ✅ Button (5 variants, 3 sizes, loading state)
- ✅ Input + Textarea (label, helper text, error state)
- ✅ Card (Header, Title, Content, Footer)
- ✅ Badge (semantic + pipeline-stage variants — signature dot pattern)
- ✅ Table (Head, Body, Row, HeaderCell, Cell) + row skeleton
- ✅ Loading states: Skeleton, Spinner
- ✅ EmptyState
- ✅ Dialog (accessible, no external dependency)
- ✅ Sidebar (responsive: fixed desktop / drawer mobile)
- ✅ TopNav (hamburger, notification bell UI, account avatar)
- ✅ DashboardShell (responsive layout wrapper)
- ✅ PageHeader (title + Quick Actions pattern)
- ✅ `/style-guide` showcase page — every token/component in one place
- ✅ `/style-guide/layout-preview` — Sidebar + TopNav + PageHeader live example
- ✅ `DESIGN_SYSTEM.md` documentation
- ✅ Verified: clean production build, all routes return HTTP 200
- ⬜ **Rameez reviews `/style-guide` and approves**

## Phase 1 — Dashboard Layout & Navigation ✅
- ✅ Responsive Sidebar (desktop fixed + collapsible, mobile drawer)
- ✅ TopNav (hamburger, breadcrumbs, search bar UI, notification button, user menu)
- ✅ DashboardShell (responsive wrapper, auto active-route highlighting)
- ✅ Navigation config in `lib/navigation.ts`
- ✅ Breadcrumbs (auto-derived from URL)

## Phase 2 — Authentication 🔄
- ✅ Supabase Auth wired up (`lib/supabase/client.ts` / `server.ts`, already present from Phase 0)
- ✅ `AuthProvider` + `useAuth()` hook (`features/auth/`)
- ✅ Login page (`/login`)
- ✅ Logout (real sign-out wired into `UserMenu`)
- ✅ Route protection via `proxy.ts` (protected dashboard paths + public-only `/login`)
- ✅ Session persistence (Supabase cookie-based SSR auth)
- ✅ Loading state (`isLoading` on `useAuth()`)
- ✅ Minimal protected `/dashboard` page to confirm the flow end-to-end
- ✅ Verified: clean production build, zero errors
- ⬜ **Rameez creates a real user in Supabase Auth and confirms login/logout work live**
- ⬜ **Rameez approves Phase 2**

## Phase 3 — Inquiries 🔄
- ✅ SQL migration: `inquiries` table with RLS (authenticated-only read/write, no public policy)
- ✅ `types/inquiry.ts` — shared type definitions
- ✅ `features/inquiries/api.ts` — data-access functions
- ✅ `components/ui/Select.tsx` — added to design system (status dropdown)
- ✅ Manual inquiry entry (`NewInquiryDialog`)
- ✅ Public API endpoint for website contact form (`POST /api/inquiries`, shared-secret + service-role pattern, CORS-ready)
- ✅ Inquiries list + status management (`/inquiries`, `InquiriesView`)
- ✅ Verified: `npm run build`, `npx tsc --noEmit`, `npm run lint` all pass with zero errors
- ✅ Verified: API endpoint correctly rejects missing/wrong secret (401) and missing fields (400)
- ⬜ **Rameez runs the migration on the real Supabase project** (`supabase/migrations/20260813120000_create_inquiries_table.sql`)
- ⬜ **Rameez sets `SUPABASE_SERVICE_ROLE_KEY`, `INQUIRY_API_SECRET`, `WEBSITE_ORIGIN` in `.env.local`**
- ⬜ **Rameez wires the live website's contact form to POST to `/api/inquiries`**
- ⬜ **Rameez approves Phase 3**

## Phase 4 — Leads 🔄
- ✅ SQL migration: `leads` table with RLS (authenticated-only, same pattern as `inquiries`), `inquiry_id` FK (nullable, `on delete set null`)
- ✅ `types/lead.ts` — shared type definitions
- ✅ `features/leads/api.ts` — `getLeads`, `createLead`, `updateLeadStatus`, `convertInquiryToLead`
- ✅ Convert inquiry → lead (`ConvertInquiryDialog`, launched from `/inquiries`)
- ✅ Automatic inquiry status update to `converted_to_lead` on successful conversion (single action, reuses `updateInquiryStatus` from Phase 3)
- ✅ Lead status management (`/leads`, `LeadsView`, optimistic updates — Contacted/Negotiating/Won/Lost)
- ✅ Reused existing components throughout (Table, Badge, Select, Dialog, Input, Textarea, Button, EmptyState, PageHeader) — no new design-system components needed
- ✅ Verified: `npm run build`, `npx tsc --noEmit`, `npm run lint` all pass with zero errors
- ⬜ **Rameez runs the migration on the real Supabase project** (`supabase/migrations/20260814090000_create_leads_table.sql`)
- ⬜ **Rameez approves Phase 4**

## Phase 5 — Clients 🔄
- ✅ SQL migration: `clients` table with RLS (authenticated-only, same pattern as `inquiries`/`leads`), `lead_id` FK (nullable, `on delete set null`), `unique` constraint on `lead_id` to prevent duplicate conversions at the DB level
- ✅ `types/client.ts` — shared type definitions
- ✅ `features/clients/api.ts` — `getClients`, `getClientById`, `getConvertedLeadIds`, `convertLeadToClient` (app-level duplicate-conversion guard + DB constraint as second line of defense)
- ✅ `features/leads/api.ts` — added `getLeadById` (needed for the Client Detail page's Related Lead card)
- ✅ Convert lead → client (`ConvertLeadDialog`, launched from `/leads`)
- ✅ Automatic lead status update to `won` on successful conversion (reuses `updateLeadStatus` from Phase 4, same pattern as Phase 4's inquiry conversion)
- ✅ Clients list with working search (name/company/email, client-side filter using the existing `SearchBar` component) and empty states (no clients yet vs. no search matches)
- ✅ Client detail page (`/clients/[id]`) — contact details, notes, related lead card, metadata; 404s via `notFound()` for an unknown ID
- ✅ Loading states for both `/clients` and `/clients/[id]` via Next.js's built-in `loading.tsx` convention, reusing `Skeleton`/`TableRowSkeleton`
- ✅ Reused existing components throughout — no new design-system components were needed
- ✅ Verified: `npm run build`, `npx tsc --noEmit`, `npm run lint` all pass with zero errors
- ⬜ **Rameez runs the migration on the real Supabase project** (`supabase/migrations/20260815090000_create_clients_table.sql`)
- ⬜ **Rameez approves Phase 5**

## Phase 6 — Projects 🔄
- ✅ SQL migration: `projects` table with RLS (authenticated-only, same pattern as prior modules), `client_id` FK **not null** (first required FK in the schema — every project must belong to exactly one client), `on delete cascade`
- ✅ `types/project.ts` — `Project`, `ProjectStatus`, `NewProjectInput`, `ProjectUpdateInput`
- ✅ `features/projects/api.ts` — `getProjects`, `getProjectsByClientId`, `getProjectById`, `createProject`, `updateProject`, `updateProjectStatus` (thin wrapper over `updateProject`, avoids duplicated update logic)
- ✅ `features/projects/components/NewProjectDialog.tsx` — one reusable dialog for both entry points (client picker from `/projects`, pre-locked client from a Client's detail page) rather than two separate components
- ✅ `features/projects/components/ProjectsView.tsx` — list, inline status Select (optimistic update, same pattern as `LeadsView`), empty state
- ✅ `features/projects/components/ProjectDetailView.tsx` — read-only detail page (client link, timeline, description); status shown as a Badge, not editable here
- ✅ `features/projects/components/ClientProjectsCard.tsx` — the "Projects" section embedded on a Client's detail page (Client Integration requirement)
- ✅ Client Integration: creating a project from a Client's detail page automatically attaches it to that client (`lockedClientId`)
- ✅ Routing: `/projects`, `/projects/[id]`, plus `loading.tsx` for both (Next.js built-in convention, reusing `Skeleton`/`TableRowSkeleton`)
- ✅ Reused existing components throughout (PageHeader, Table, Button, Badge, Dialog, Select, Typography, EmptyState, Input, Textarea) — no new design-system components, no redesign
- ✅ Verified: `npm run build`, `npx tsc --noEmit`, `npm run lint` all pass with zero errors
- ⬜ **Rameez runs the migration on the real Supabase project** (`supabase/migrations/20260816090000_create_projects_table.sql`)
- ⬜ **Rameez approves Phase 6**

## Phase 7 — Tasks 🔄
- ✅ SQL migration: `tasks` table with RLS (authenticated-only, same pattern as prior modules), `project_id` FK **not null**, `on delete cascade`; includes `assigned_to` (nullable FK to `auth.users`, unused until team members exist)
- ✅ `types/task.ts` — `Task`, `TaskStatus`, `NewTaskInput`, `UpdateTaskInput` (no `priority`/`updated_at` — not in the frozen blueprint schema)
- ✅ `features/tasks/api.ts` — `getTasks(projectId)`, `getTaskById`, `createTask`, `updateTask`, `updateTaskStatus` (thin wrapper over `updateTask`); no `deleteTask` — the blueprint specifies no delete policy for any table so far
- ✅ `features/tasks/components/TaskFormDialog.tsx` — one reusable dialog for both create and edit (same approach as `NewProjectDialog`)
- ✅ `features/tasks/components/ProjectTasksCard.tsx` — the "Tasks" section embedded on a Project's detail page: list, inline status Select (optimistic update), edit-on-click, empty state
- ✅ Project Integration: tasks always stay linked to their project; no standalone `/tasks` route added (matches the frozen nav config — tasks aren't a top-level module)
- ✅ Reused existing components throughout (Card, Button, Select, Dialog, Input, Textarea, Typography) — no new design-system components, no redesign
- ✅ Verified: `npm run build`, `npx tsc --noEmit`, `npm run lint` all pass with zero errors
- ⬜ **Rameez runs the migration on the real Supabase project** (`supabase/migrations/20260818090000_create_tasks_table.sql`)
- ⬜ **Rameez approves Phase 7**

> Note: `supabase/migrations/20260817090000_create_invoices_table.sql` also exists from a mislabeled earlier request — it's correct, blueprint-compliant Phase 9 content, just created out of order. It isn't referenced by any code yet and won't be until Phase 9 actually begins.
## Phase 8 — Revisions 🔄
- ✅ SQL migration: `revisions` table with RLS (authenticated-only, same pattern as prior modules), `project_id` FK **not null**, `on delete cascade`, `unique(project_id, round_number)` to prevent round-number collisions
- ✅ `types/revision.ts` — `Revision`, `RevisionStatus`, `NewRevisionInput`, `UpdateRevisionInput` (single `feedback` field + `round_number`, matching the frozen schema — no separate title/notes, no requested_at/completed_at/updated_at)
- ✅ `features/revisions/api.ts` — `getRevisions(projectId)` (oldest-first, for a readable history), `getRevisionById`, `createRevision` (auto-assigns the next `round_number` per project), `updateRevision`, `updateRevisionStatus` (thin wrapper over `updateRevision`)
- ✅ `features/revisions/components/RevisionFormDialog.tsx` — one reusable dialog for both create and edit (same approach as `TaskFormDialog`/`NewProjectDialog`)
- ✅ `features/revisions/components/ProjectRevisionsCard.tsx` — the "Revisions" section embedded on a Project's detail page: full history list, inline status Select (optimistic update), click-to-edit feedback, empty state
- ✅ Project Integration: revisions always stay linked to their project; no standalone `/revisions` route added (matches the frozen nav config, same reasoning as Tasks in Phase 7)
- ✅ Reused existing components throughout (Card, Button, Select, Dialog, Textarea, Typography) — no new design-system components, no redesign
- ✅ Verified: `npm run build`, `npx tsc --noEmit`, `npm run lint` all pass with zero errors
- ⬜ **Rameez runs the migration on the real Supabase project** (`supabase/migrations/20260819090000_create_revisions_table.sql`)
- ⬜ **Rameez approves Phase 8**

## Phase 9 — Invoices 🔄
- ✅ SQL migration reused from Phase 7's aside: `invoices` table with RLS (authenticated-only, same pattern as prior modules), `project_id` FK **not null**, `on delete cascade`, `unique` `invoice_number`
- ✅ `types/invoice.ts` — `Invoice`, `InvoiceStatus`, `NewInvoiceInput`, `UpdateInvoiceInput` (amount + due_date only, matching the frozen schema — no issued_date/notes column)
- ✅ `features/invoices/api.ts` — `getInvoices(projectId)`, `getInvoiceById`, `createInvoice` (auto-generates the next sequential `INV-XXXX` number, globally across the agency), `updateInvoice`, `updateInvoiceStatus` (thin wrapper over `updateInvoice`)
- ✅ `features/invoices/components/InvoiceStatusBadge.tsx` — read-only status indicator, reused Badge variants, exports the label/variant maps
- ✅ `features/invoices/components/InvoiceFormDialog.tsx` — one reusable dialog for both create and edit (amount, due date); amount validated `> 0` client-side
- ✅ `features/invoices/components/InvoicesCard.tsx` — the "Invoices" section embedded on a Project's detail page: list, inline status Select (optimistic update) + status badge, click-to-edit amount/due date, empty state
- ✅ Project Integration: invoices always stay linked to their project; card placed below Tasks and Revisions on `/projects/[id]`, no standalone `/invoices` route added (same reasoning as Tasks/Revisions)
- ✅ Reused existing components throughout (Card, Button, Select, Dialog, Input, Badge, Typography) — no new design-system components, no redesign
- ✅ Verified: `npm run build`, `npx tsc --noEmit`, `npm run lint` all pass with zero errors
- ⬜ **Rameez runs the migration on the real Supabase project** (`supabase/migrations/20260817090000_create_invoices_table.sql`)
- ⬜ **Rameez approves Phase 9**
## Phase 10 — Payments 🔄
- ✅ SQL migration: `payments` table with RLS, `invoice_id` FK **not null**, `on delete cascade`; the **first module with a delete policy** (correcting a mis-entered payment is a real need, unlike arbitrary deletion elsewhere)
- ✅ `types/payment.ts` — `Payment`, `PaymentMethod`, `NewPaymentInput`, `UpdatePaymentInput`
- ✅ `features/payments/api.ts` — `getPayments(invoiceId)`, `getPaymentById`, `createPayment`, `updatePayment`, `deletePayment`, plus an internal `syncInvoiceStatus` that reuses `getInvoiceById`/`updateInvoiceStatus` from Phase 9 instead of duplicating invoice logic
- ✅ Automatic invoice status sync after every create/update/delete: 0 paid → sent (draft stays draft), partial → `partially_paid`, full → `paid`
- ✅ Payments can never exceed an invoice's remaining balance — enforced both server-side (`api.ts`, before any write) and client-side (`PaymentFormDialog`, before submit)
- ✅ `features/payments/components/PaymentHistoryTable.tsx` — presentational list with edit/delete row actions
- ✅ `features/payments/components/PaymentFormDialog.tsx` — one reusable dialog for both create and edit
- ✅ `features/payments/components/PaymentsCard.tsx` — totals (Invoice Total / Total Paid / Remaining Balance), history, add/edit/delete, with a delete-confirmation step
- ✅ Invoice Integration: a "Payments" button per invoice row on `InvoicesCard` opens the above in a modal
- ✅ `components/ui/Dialog.tsx` — added an optional `size` prop (`"md"` default, `"lg"` for the payments modal) — backward compatible, every other dialog in the app is unaffected
- ✅ `app/(dashboard)/payments/page.tsx` + `loading.tsx` — top-level `/payments` route (was missing, causing a 404 despite `lib/navigation.ts` already linking to it)
- ✅ `features/payments/components/PaymentsCardStandalone.tsx` — thin client wrapper so `PaymentsCard`'s required `onInvoiceChange` prop can be supplied safely from a Server Component page (React Server Components can't pass functions as props to Client Components)
- ✅ Verified: `npm run build`, `npx tsc --noEmit`, `npm run lint` all pass with zero errors
- ⬜ **Rameez runs the migration on the real Supabase project** (`supabase/migrations/20260821090000_create_payments_table.sql`)
- ⬜ **Rameez approves Phase 10**

Phase 11 — Services Catalog 🔄
- ✅ SQL migration: `services` table with authenticated-only RLS, plus the blueprint-approved optional `projects.service_id` link
- ✅ `types/service.ts` and `features/services/api.ts` — catalog types and server/browser-safe data access
- ✅ `/services` catalog — add, edit, search, retire, and reactivate services without deleting historical records
- ✅ New-project service picker — active catalog services can be linked to a project from either project creation entry point
- ⬜ **Rameez runs the migration on the real Supabase project** (`supabase/migrations/20260822090000_create_services_table.sql`)
- ⬜ **Rameez approves Phase 11**

## Phase 12 — Activity Log ✅
- ✅ SQL migration: append-only `activity_logs` table with authenticated-only read access
- ✅ Composite index on `entity_type`, `entity_id`, and `created_at` for fast future timeline/feed queries
- ✅ Database triggers automatically record create, update, status-change, and payment events across CRM modules
- ✅ `types/activity-log.ts` — shared activity-log types
- ✅ `features/activity-log/api.ts` — read-only helpers for general and entity-specific activity history
- ✅ Foundation ready for future Notifications, Messages, Dashboard Recent Activity, and Client Activity Timeline
- ✅ Verified locally: `npm run lint`, `npx tsc --noEmit`, and `npm run build`
- ✅ Rameez tested and approved Phase 12

## Phase 13 — Notifications ✅- 
✅ SQL migration: `notifications` table with authenticated-user access policies- 
✅ `types/notification.ts` — shared notification types- 
✅ `features/notifications/api.ts` — notification fetch, unread count, mark-as-read, and mark-all-as-read helpers- 
✅ `NotificationBell` — dashboard notification bell with unread count badge and dropdown notification list- 
✅ Individual notifications can be marked as read and linked notifications navigate to their target page- 
✅ **Mark all read** functionality implemented- 
✅ `NotificationCenter` — full notifications page with unread state and notification management- 
✅ **View all notifications** navigation integrated into the dashboard notification dropdown- 
✅ Notifications page integrated with the existing `DashboardShell`, Sidebar, and TopNav layout- 
✅ Notification dropdown overlay and z-index styling polished for a clean foreground panel- 
✅ Verified Supabase migration successfully pushed to the remote database- 
✅ Verified locally: `npm run lint` and `npx tsc --noEmit`- 
✅ Rameez tested and approved Phase 13

Phase 14 — Messages ✅

✅ Gmail message sync implemented via /api/gmail/sync

✅ Gmail conversations are grouped using gmail_thread_id

✅ Existing Gmail messages are detected and skipped safely to prevent duplicates

✅ Conversation history displayed in /messages

✅ Message details displayed with sender, recipient, subject, body, and timestamp

✅ Inbound/outbound message direction handled

✅ Gmail message body extraction supports text/plain and text/html, including nested MIME parts

✅ Empty/invalid message content handled gracefully

✅ Conversation search implemented

✅ Conversation selection and message history loading implemented

✅ Reply composer implemented

✅ Reply sending implemented through Resend

✅ Sent replies are saved back into the messages table

✅ Sent messages are linked to the existing Gmail conversation/thread

✅ Messages UI/sidebar active-state issue fixed

✅ Responsive Messages interface verified

✅ Verified manually in the browser

✅ Verified Gmail sync endpoint returns successfully

✅ Rameez tested and confirmed Phase 14 is working smoothly

## Phase 15 — File Management ✅

✅ Project file management implemented

✅ `project_files` database table created in Supabase

✅ Project files linked to projects using `project_id`

✅ Supabase Storage `project-files` bucket integrated

✅ File upload implemented from project detail page

✅ Uploaded files stored in Supabase Storage

✅ File metadata saved in `project_files`

✅ Original filename preserved in database

✅ MIME type and file size stored

✅ Uploading state and loading state handled

✅ Authentication checked before file upload

✅ File download implemented using signed Supabase Storage URLs

✅ File deletion implemented

✅ File removed from Supabase Storage on deletion

✅ File database record removed on deletion

✅ Failed database insert safely cleans up uploaded storage file

✅ File list displayed inside project detail page

✅ Empty file state implemented

✅ File size formatting implemented

✅ File date formatting implemented

✅ Upload/download/delete actions verified

✅ Project Files section integrated into `ProjectDetailView`

✅ `/api/files` POST endpoint implemented

✅ `/api/files/[id]` DELETE endpoint implemented

✅ Row Level Security enabled for `project_files`

✅ Authenticated-user RLS policies implemented

✅ TypeScript validation passed

✅ Production build passed

✅ File upload tested manually in the browser

✅ File download tested manually in the browser

✅ File deletion tested manually in the browser

✅ Rameez tested and confirmed Phase 15 is working smoothly

Phase 16 — Dashboard Analytics & Quick Actions ✅
✅ Dashboard analytics implemented
✅ Revenue/conversion statistics implemented
✅ Dashboard quick actions implemented
✅ Quick actions linked to relevant CRM sections
✅ Responsive dashboard layout implemented
✅ asChild TypeScript issue fixed
✅ ESLint checked — 0 errors
✅ TypeScript checked successfully
✅ Production build completed successfully
✅ Dashboard route /dashboard builds successfully
✅ Dashboard manually verified in browser
✅ Rameez tested and confirmed Phase 16 is working smoothly

# Agency CRM — Tasks

## Phase 17 — Client Activity Timeline

### Status: COMPLETE

- [x] Add activity log API helper for entity-specific activity
- [x] Add `ActivityTimeline` component
- [x] Load client activity logs on client detail page
- [x] Filter activity logs by `entity_type = client`
- [x] Filter activity logs by client ID
- [x] Display activity history chronologically
- [x] Integrate timeline into `/clients/[id]`
- [x] Preserve existing client contact details
- [x] Preserve related lead section
- [x] Preserve client projects section
- [x] Preserve client notes section
- [x] Verify TypeScript
- [x] Verify ESLint
- [x] Verify production build
- [x] Verify dashboard/client detail page in browser
- [x] Commit changes to Git
- [x] Push changes to GitHub

### Files Added

- `features/activity-log/components/ActivityTimeline.tsx`

### Files Updated

- `app/(dashboard)/clients/[id]/page.tsx`
- `features/clients/components/ClientDetailView.tsx`

### Validation

```text
npx tsc --noEmit  → PASS
npm run lint      → PASS
npm run build     → PASS
Browser QA        → PASS
Git push          → PASS

## Phase 19 — Full PWA Testing ⬜
- ⬜ iPhone install test
- ⬜ Responsive QA pass on all modules

---

**Rule:** Each phase requires Rameez's explicit confirmation before the next one begins. No skipping ahead.

## Phase 18 — Dashboard Polish ✅

### Status: COMPLETE

- [x] Dashboard business overview polished
- [x] Project analytics added
- [x] Task analytics added
- [x] Lead conversion metric displayed
- [x] Revenue and outstanding balance metrics displayed
- [x] Dashboard Quick Actions polished
- [x] Existing design-system components reused
- [x] Responsive dashboard layout verified
- [x] ESLint verified
- [x] TypeScript verified
- [x] Production build verified
- [x] Git changes ready for commit

## CRM security and reliability fixes

- [x] Gmail authentication and OAuth state checks
- [x] Protected Profile, Settings and Notifications
- [x] Restricted login redirects and sandboxed email HTML
- [x] Fresh database migration order corrected
- [x] Transactional, retry-safe inquiry conversion implemented and tested locally
- [x] PWA dashboard start and offline fallback corrected
- [x] Existing invoice/payment lint errors corrected
- [x] 24 regression tests passed
- [x] Default production build passed
- [x] Apply atomic conversion migration to the existing live Supabase database (approved by Rameez; SQL execution succeeded)
- [ ] Verify authenticated flows and real iPhone installation

Website integration and deployment remain outside this fixes batch.


## Modern workspace UI

- [x] Shared light and dark visual tokens polished
- [x] Sidebar, header, metric cards and financial overview refreshed
- [x] Mobile drawer and desktop sidebar interactions checked
- [x] Sample-data preview added to the existing style guide route
- [x] Lint, TypeScript, production build and existing 24 regression tests passed
- [ ] Real iPhone/Safari installation and authenticated end-to-end verification

### Approved October 21 batch

- [x] Personal lead follow-ups and last-contact tracking
- [x] Today screen: reminders, task/project deadlines, pending invoice balances
- [x] Quotations and private quotation/invoice PDFs
- [x] Service catalog pricing, item totals, discount/tax and requested advance
- [x] Atomic accepted-quotation conversion; old invoice compatibility
- [x] Isolated migration/security/billing tests and local browser/PDF checks
- [ ] Apply the reviewed October 21 migration to live Supabase (owner approval)
- [ ] Staging multi-session concurrency check before broader team rollout
- [ ] Actual iPhone installation and device QA after deployment (now live on Netlify)

Future improvements (not built): background iPhone push, reusable proposal
presets, document email sending/approval links, additional currencies/RTL PDFs.
Marketing website changes and deployment remain outside this batch.

### Deployment — 2026-12-16

- [x] Hosting decided: Netlify Free in a separate account (Render needed a billing card; Vercel Hobby is non-commercial only)
- [x] CRM deployed at https://evokeflow-crm.netlify.app from `main` (3474f50); builds stopped, production public, previews private
- [x] Pre-build environment variables set (see LAUNCH.md)
- [x] Supabase Auth Site URL and `/reset-password` redirect set; public signup confirmed off
- [x] Live health check, login redirect and owner sign-in verified
- [x] PDF download verified on the live site (quotation QUO-0001 and invoice INV-0005: 200, `application/pdf`, totals correct) — 2026-12-17
- [x] One full test-data flow: lead → follow-up → quotation/PDF → accepted quotation → draft invoice → payment (2026-12-17, all steps pass)
- [x] TEST records deleted 2026-12-17 (Supabase SQL Editor, one transaction by exact IDs; the CRM has no delete for quotations, projects or invoices)
- [ ] Optional feature (needs approval): delete for quotations/projects/invoices in the CRM — quotations have no delete policy, so a quote blocks removing its lead, client and invoice
- [ ] Minor: a new manual inquiry only appears in the Inquiries list after a page reload
- [ ] iPhone: Safari login, forms, PDF, Add to Home Screen, offline message
- [x] Gmail: existing OAuth client (Testing mode, evokecreativecreations@gmail.com test user) given the live callback; `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI` set; connected and first sync OK (10 fetched, 10 inserted)
- [ ] Reconnect Gmail every 7 days while the OAuth app is in Testing mode (Google expires refresh tokens)
- [ ] Optional feature (needs approval): Connect/Sync Gmail buttons in the CRM — today connect is the `/api/gmail/auth` link and sync is a POST to `/api/gmail/sync`
- [x] Optional `RESEND_REPLY_TO` added to the send route so client replies reach the agency Gmail (sending domain has no inbox)
- [x] Resend: domain already verified; `RESEND_API_KEY` (secret), `RESEND_FROM_EMAIL`, `RESEND_REPLY_TO` set on Netlify; redeployed f0033f8 (builds stopped again)
- [x] Test send from Messages: owner replied to a self-sent test email; delivered from hello@evokecreativecreations.com and replies route to Gmail (2026-12-17)
- [ ] Gmail sync reads only the latest 10 messages and skips Spam; the first test email landed in Spam
- [x] Website contact form bridge built (website repo branch `crm-inquiry-bridge`, da96d4f): Netlify Function on the website forwards to `/api/inquiries`; no CRM code change
- [x] Website bridge live 2026-12-17: new `INQUIRY_API_SECRET` set on both Netlify projects, CRM redeployed (719ae89, builds stopped again), website merged and auto-deployed (da96d4f); live test enquiry arrived as source Website and was deleted
- [ ] Monthly Supabase backup routine and a plan to keep the free project from pausing
- [x] EvokeFlow landing page live at https://evokecreativecreations.com/evokeflow (website 49219da), with light animations; demo requests reach CRM Inquiries
- [x] Studio site footer (all pages) and HTML sitemap link to `/evokeflow` (website 1bd209f)
