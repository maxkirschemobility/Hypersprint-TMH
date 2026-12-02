import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { formatIssue } from "./lib/issues.js";
import { type ValidateOptions, validateSite } from "./lib/validate-site.js";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..");

export async function runValidate(
  rootAbs: string,
  options: ValidateOptions = {},
): Promise<number> {
  const report = await validateSite(rootAbs, options);
  for (const issue of [...report.errors, ...report.warnings]) {
    console.log(formatIssue(issue));
  }
  const summary = `${report.errors.length} error(s), ${report.warnings.length} warning(s)`;
  if (report.errors.length > 0) {
    console.error(`validate failed: ${summary}`);
    return 1;
  }
  console.log(`validate passed: ${summary}`);
  return 0;
}

const isMain = process.argv[1] === fileURLToPath(import.meta.url);
if (isMain) {
  process.exitCode = await runValidate(repoRoot, {
    strictConsent: process.argv.includes("--strict-consent"),
  });
}
