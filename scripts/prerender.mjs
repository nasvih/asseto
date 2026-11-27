// Build-time prerender: renders every route to static HTML in dist/.
// Render serves static files only (no SPA rewrite), so each route needs its own file.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, routes } = await import(pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href);

for (const url of routes) {
  const { html, head } = render(url);
  if (!head.includes("<title")) throw new Error(`No <title> rendered for ${url}`);
  const page = template.replace("<!--app-head-->", head).replace("<!--app-html-->", html);
  const targets =
    url === "/"
      ? [path.join(dist, "index.html")]
      : [path.join(dist, url, "index.html"), path.join(dist, `${url}.html`)];
  for (const file of targets) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, page);
  }
  console.log(`prerendered ${url}`);
}

// sitemap.xml from the same route list (kept in public/ too so the repo copy stays in sync)
const LASTMOD = "2026-11-27";
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  routes.map((r) => `  <url><loc>https://asseto.in${r}</loc><lastmod>${LASTMOD}</lastmod></url>`).join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.writeFileSync(path.join(root, "public", "sitemap.xml"), sitemap);
console.log(`sitemap: ${routes.length} urls`);
