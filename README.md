# EvokeFlow CRM

From first inquiry to final payment. A private agency workspace built with Next.js, Supabase and Tailwind CSS, with a separate public product-preview landing page.

## Run locally

Use Node.js 22 or 24. Copy `.env.local.example` to `.env.local`, supply your own Supabase public URL/key, then run `npm ci` and `npm run dev`. Keep real credentials out of Git. Optional website/email integration secrets are not needed for the sample preview.

The CRM starts at `/dashboard` and requires an existing authorized agency account. `/style-guide/workflow-preview` is an illustrative sample with no saved changes. The standalone landing source lives at `marketing/evokeflow/dist`; serve it with any static HTTP server.

## Checks

- `npm test`: isolated PostgreSQL/RLS/rollback and application regression tests; no live database records are changed.
- `npm run lint` and `npm run build`: code and production build checks.
- `npm run launch:check`: configuration checks; add `-- --url http://127.0.0.1:3000` for anonymous HTTP smoke checks or `-- --database` for read-only schema/signup checks.

## Launch and data model

Read [LAUNCH.md](LAUNCH.md) before deployment and [supabase/README.md](supabase/README.md) before any database update. `render.yaml` provides an explicitly Free demo/pilot hosting configuration with automatic deployment disabled. Free hosting has sleep/usage limits; no always-on availability is promised.

This build uses a shared agency data model. Public signup must be disabled and unrelated businesses must not share its database. The public landing offers guided demos, not automatic product access. Social assets, captions and a recording script are in `marketing/launch`.

Website integration, physical iPhone verification, closed-app push, automated outbound email and separate business workspaces are not completed by deploying this repository.
