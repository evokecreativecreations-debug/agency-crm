# Manual activation receipt — 4 November 2026

The owner explicitly approved the pending follow-up, Today and quotation/billing update. The exact SQL source below was executed through the existing project's Supabase SQL Editor and returned success. No new Supabase project, paid plan, preview branch or hosted resource was created.

- File: `migrations/20261021090000_followups_and_billing.sql`
- SHA-256: `787ab15b97595c2ca3fc085178396687ae00f7f3cfd313872fd31987dc82b5c0`
- Existing leads/invoices/notifications counts and invoice/payment totals remained unchanged. No client records were exported or deleted.
- New follow-up/quotation schema is available through the API. Public signup is disabled.
- Anonymous execution of reminder collection and quotation conversion remains denied.
- Today and Quotations were loaded using the existing signed-in agency session. No new business document or test payment was created.
- Automatic production GitHub deployment was turned off before pushing source; paid preview branching was already off.

This is a manual execution receipt, not a migration-ledger repair. The remote migration ledger had stopped before the project-files migration. Do not re-enable automatic production migration deployment until the history is reconciled against the already-present schema. Do not rerun the new feature batch.

Full-record backup export was blocked by automatic privacy review. Aggregate/schema verification was used; a full database backup was not claimed. Physical iPhone testing, public hosting and an authenticated create/convert/payment acceptance flow remain rollout checks.
