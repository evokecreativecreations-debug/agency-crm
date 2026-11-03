// Read-only launch checks. Never print key values or query business records.
import { existsSync } from "node:fs";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const args = process.argv.slice(2);
const database = args.includes("--database");
const urlArg = args.indexOf("--url");
let failures = 0;
function report(ok, message) {
  console.log(`${ok ? "PASS" : "FAIL"} ${message}`);
  if (!ok) failures++;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const configured = Boolean(supabaseUrl && anonKey && !/your-|placeholder/i.test(`${supabaseUrl} ${anonKey}`));
report(configured, "Supabase browser configuration is present (values hidden).");
report(!Object.keys(process.env).some(key => key.startsWith("NEXT_PUBLIC_") && /SERVICE_ROLE|SECRET|PRIVATE|PASSWORD/.test(key)), "No server secret is exposed through a public environment variable.");

if (database && configured) {
  const base = new URL(supabaseUrl);
  if (base.protocol !== "https:" || !base.hostname.endsWith(".supabase.co") || base.username || base.password) {
    throw new Error("Database check requires the configured HTTPS Supabase project origin.");
  }
  const checks = [
    ["leads", "id,last_contacted_at"],
    ["lead_followups", "id"],
    ["quotations", "id"],
    ["invoices", "id,line_items"],
  ];
  for (const [table, columns] of checks) {
    try {
      const url = new URL(`/rest/v1/${table}`, base);
      url.searchParams.set("select", columns);
      url.searchParams.set("limit", "0");
      const response = await fetch(url, { headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` }, signal: AbortSignal.timeout(20000) });
      report(response.ok, `${table}: schema available to API (no records requested), HTTP ${response.status}.`);
    } catch {
      report(false, `${table}: project is unreachable or paused; no records requested.`);
    }
  }
  try {
    const settings = await fetch(new URL("/auth/v1/settings", base), { headers: { apikey: anonKey }, signal: AbortSignal.timeout(20000) });
    const body = settings.ok ? await settings.json() : {};
    report(body.disable_signup === true, "Public self-signup is disabled for the shared agency workspace.");
  } catch {
    report(false, "Unable to verify invite-only authentication settings.");
  }
  console.log("Schema visibility is not an authenticated workflow, ownership or concurrency test.");
}

if (urlArg !== -1) {
  const base = new URL(args[urlArg + 1]);
  if (base.username || base.password || base.search || base.hash || base.pathname !== "/" || !["https:", "http:"].includes(base.protocol)) {
    throw new Error("Use a plain application origin without credentials, query or path.");
  }
  const checks = [["/api/health", 200], ["/manifest.webmanifest", 200], ["/offline.html", 200], ["/today", 307], ["/quotations", 307], ["/api/reminders", 405]];
  for (const [path, status] of checks) {
    try {
      const response = await fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(90000) });
      report(response.status === status, `${path}: HTTP ${response.status}, expected ${status}.`);
      if (path === "/api/health" && response.ok) report((await response.json()).status === "ok", "Liveness response is healthy.");
      if (path === "/manifest.webmanifest" && response.ok) {
        const manifest = await response.json();
        report(manifest.name === "EvokeFlow CRM" && manifest.start_url === "/dashboard", "Install manifest uses EvokeFlow and a protected start page.");
      }
      if (status === 307 && response.status === 307) report(new URL(response.headers.get("location"), base).pathname === "/login", `${path}: anonymous request redirects to login.`);
    } catch {
      report(false, `${path}: request failed or timed out.`);
    }
  }
}

console.log(`Launch preflight finished with ${failures} failed check(s).`);
process.exitCode = failures ? 1 : 0;
