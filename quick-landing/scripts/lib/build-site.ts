import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { bustAssetCaches } from "./cache-bust.js";
import { discoverUnits, type PageUnit } from "./discover.js";
import { parseDocument, readRobotsMeta } from "./html-dom.js";
import { formatIssue } from "./issues.js";
import { ASSETS_DIR, COMPONENTS_DIR, PAGES_DIR } from "./rules.js";
import { validateSite } from "./validate-site.js";

export const DEFAULT_BASE_URL = "https://go.mobilityhouse.com";
export const SIZE_WARN_BYTES = 300 * 1024 * 1024;
export const SIZE_FAIL_BYTES = 1024 * 1024 * 1024;

export interface BuildOptions {
  rootAbs: string;
  outDirAbs: string;
  nginxOutDirAbs: string;
  baseUrl: string;
  sizeWarnBytes?: number;
  sizeFailBytes?: number;
}

export interface BuildResult {
  indexPages: string[];
  noindexPages: string[];
  totalBytes: number;
  warnings: string[];
}

export function resolveBaseUrl(env: NodeJS.ProcessEnv): string {
  const raw = env.LANDING_PAGES_BASE_URL ?? DEFAULT_BASE_URL;
  const parsed = new URL(raw);
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error(`LANDING_PAGES_BASE_URL must be http(s), got "${raw}"`);
  }
  return raw.replace(/\/+$/, "");
}

export async function buildSite(options: BuildOptions): Promise<BuildResult> {
  const { rootAbs, outDirAbs, nginxOutDirAbs, baseUrl } = options;
  const sizeWarnBytes = options.sizeWarnBytes ?? SIZE_WARN_BYTES;
  const sizeFailBytes = options.sizeFailBytes ?? SIZE_FAIL_BYTES;

  const report = await validateSite(rootAbs);
  if (report.errors.length > 0) {
    const first = report.errors.map(formatIssue).join("\n");
    throw new Error(
      `refusing to build: ${report.errors.length} validation error(s)\n${first}`,
    );
  }

  const { items: units } = discoverUnits(rootAbs, PAGES_DIR, true);
  const assetsAbs = join(rootAbs, ASSETS_DIR);
  const footerHtml = readFileSync(join(rootAbs, COMPONENTS_DIR, "footer.html"), "utf8");
  const footerCss = readFileSync(join(rootAbs, COMPONENTS_DIR, "footer.css"), "utf8");

  rmSync(outDirAbs, { recursive: true, force: true });
  rmSync(nginxOutDirAbs, { recursive: true, force: true });
  mkdirSync(outDirAbs, { recursive: true });
  mkdirSync(nginxOutDirAbs, { recursive: true });

  const indexPages: string[] = [];
  const noindexPages: string[] = [];
  for (const unit of units) {
    const robots = placeUnit(rootAbs, outDirAbs, unit);
    if (robots === "noindex") noindexPages.push(unit.name);
    else indexPages.push(unit.name);
  }
  indexPages.sort();
  noindexPages.sort();

  cpSync(assetsAbs, join(outDirAbs, "_design-system"), { recursive: true });
  const faviconSource = join(assetsAbs, "favicon.ico");
  if (!existsSync(faviconSource)) {
    throw new Error(`missing ${ASSETS_DIR}/favicon.ico`);
  }
  copyFileSync(faviconSource, join(outDirAbs, "favicon.ico"));

  writeFileSync(join(outDirAbs, "robots.txt"), robotsTxt(baseUrl));
  writeFileSync(join(outDirAbs, "sitemap.xml"), sitemapXml(indexPages, baseUrl));

  mkdirSync(join(outDirAbs, "_errors"), { recursive: true });
  writeFileSync(
    join(outDirAbs, "_errors", "404.html"),
    notFoundHtml(footerHtml, footerCss),
  );

  bustAssetCaches(outDirAbs);

  writeFileSync(join(nginxOutDirAbs, "noindex-map.conf"), noindexMap(noindexPages));

  const totalBytes = directorySize(outDirAbs);
  const warnings: string[] = [];
  if (totalBytes > sizeFailBytes) {
    throw new Error(
      `dist is ${mb(totalBytes)} MB, above the ${mb(sizeFailBytes)} MB build limit`,
    );
  }
  if (totalBytes > sizeWarnBytes) {
    warnings.push(
      `dist is ${mb(totalBytes)} MB, above the ${mb(sizeWarnBytes)} MB warning threshold; move large media to the Strapi CDN`,
    );
  }
  return { indexPages, noindexPages, totalBytes, warnings };
}

/** Copies one page into dist and returns its robots directive. */
function placeUnit(
  rootAbs: string,
  outDirAbs: string,
  unit: PageUnit,
): "index" | "noindex" | "invalid" | null {
  if (unit.kind === "folder" && unit.folderAbs) {
    cpSync(unit.folderAbs, join(outDirAbs, unit.name), { recursive: true });
  } else {
    const target = join(outDirAbs, unit.name);
    mkdirSync(target, { recursive: true });
    copyFileSync(join(rootAbs, unit.entryPath), join(target, "index.html"));
  }
  const html = readFileSync(join(rootAbs, unit.entryPath), "utf8");
  return readRobotsMeta(parseDocument(html)).directive;
}

export function robotsTxt(baseUrl: string): string {
  return ["User-agent: *", "Allow: /", "", `Sitemap: ${baseUrl}/sitemap.xml`, ""].join(
    "\n",
  );
}

export function sitemapXml(indexPages: readonly string[], baseUrl: string): string {
  const urls = indexPages
    .map((name) => `  <url><loc>${baseUrl}/${name}/</loc></url>`)
    .join("\n");
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...(urls ? [urls] : []),
    "</urlset>",
    "",
  ].join("\n");
}

/** nginx `map` include, read by docker/nginx.conf to set X-Robots-Tag. */
export function noindexMap(noindexPages: readonly string[]): string {
  const lines = [
    "# Generated by scripts/build.ts from each page's robots meta. Do not edit.",
    "map $uri $lp_noindex_page {",
    "    default 0;",
  ];
  if (noindexPages.length > 0) {
    lines.push(`    ~^/(${noindexPages.join("|")})(/|$) 1;`);
  }
  lines.push("}", "");
  return lines.join("\n");
}

export function notFoundHtml(footerHtml: string, footerCss: string): string {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex, nofollow">
    <title>Page not found</title>
    <link rel="stylesheet" href="/_design-system/tokens.css">
    <link rel="stylesheet" href="/_design-system/base.css">
    <link rel="stylesheet" href="/_design-system/components.css">
    <style>
${footerCss.trimEnd()}
    </style>
  </head>
  <body>
    <main class="lp-section lp-section--white">
      <div class="lp-container">
        <h1>Page not found</h1>
        <p class="lp-lead">The page you were looking for does not exist.</p>
      </div>
    </main>
${footerHtml.trimEnd()}
    <script src="/_design-system/consent.js" defer></script>
  </body>
</html>
`;
}

function directorySize(dirAbs: string): number {
  let total = 0;
  for (const entry of readdirSync(dirAbs, { withFileTypes: true })) {
    const abs = join(dirAbs, entry.name);
    total += entry.isDirectory() ? directorySize(abs) : statSync(abs).size;
  }
  return total;
}

function mb(bytes: number): string {
  return (bytes / (1024 * 1024)).toFixed(1);
}
