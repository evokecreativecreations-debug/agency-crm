import { readFile, writeFile } from "node:fs/promises";

const path = new URL("../marketing/evokeflow/dist/index.html", import.meta.url);
const origin = process.env.LANDING_ORIGIN || process.env.RENDER_EXTERNAL_URL;
if (origin) {
  const url = new URL(origin);
  if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("Landing origin must be a plain HTTPS origin.");
  }
  const base = url.origin;
  const original = await readFile(path, "utf8");
  const clean = original.replace(/\s*<link rel="canonical"[^>]*>/g, "").replace(/\s*<meta property="og:(?:url|image)"[^>]*>/g, "");
  const tags = `\n  <link rel="canonical" href="${base}/">\n  <meta property="og:url" content="${base}/">\n  <meta property="og:image" content="${base}/assets/og.png">\n`;
  await writeFile(path, clean.replace("</head>", `${tags}</head>`));
  console.log("Landing deployment metadata prepared.");
} else {
  console.log("Static landing ready. Set LANDING_ORIGIN or RENDER_EXTERNAL_URL before public publication for absolute share metadata.");
}
