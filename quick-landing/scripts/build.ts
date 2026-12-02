import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildSite, resolveBaseUrl } from "./lib/build-site.js";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

const isMain = process.argv[1] === fileURLToPath(import.meta.url);
if (isMain) {
  const result = await buildSite({
    rootAbs: repoRoot,
    outDirAbs: join(repoRoot, "dist"),
    nginxOutDirAbs: join(repoRoot, "dist-nginx"),
    baseUrl: resolveBaseUrl(process.env),
  });
  for (const warning of result.warnings) {
    console.warn(`WARN ${warning}`);
  }
  console.log(`index pages:   ${result.indexPages.join(", ") || "(none)"}`);
  console.log(`noindex pages: ${result.noindexPages.join(", ") || "(none)"}`);
  console.log(`dist size:     ${(result.totalBytes / (1024 * 1024)).toFixed(2)} MB`);
  console.log("build passed");
}
