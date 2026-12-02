import type { Issue } from "./issues.js";
import { error } from "./issues.js";
import { checkReference, type ReferenceContext } from "./references.js";
import { GOOGLE_TAG_PATTERNS } from "./rules.js";

export function extractCssUrls(css: string): string[] {
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const urls: string[] = [];
  for (const match of withoutComments.matchAll(
    /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/gi,
  )) {
    urls.push((match[1] ?? match[2] ?? match[3] ?? "").trim());
  }
  for (const match of withoutComments.matchAll(/@import\s+(?:"([^"]*)"|'([^']*)')/gi)) {
    urls.push((match[1] ?? match[2] ?? "").trim());
  }
  return urls;
}

export function checkCssUrls(
  css: string,
  file: string,
  ctx: ReferenceContext,
  line?: number,
): Issue[] {
  const issues: Issue[] = [];
  for (const url of extractCssUrls(css)) {
    const problem = checkReference(url, "resource", ctx);
    if (problem) {
      issues.push({
        rule: problem.rule,
        severity: "error",
        file,
        ...(line ? { line } : {}),
        message: `CSS: ${problem.message}`,
      });
    }
  }
  return issues;
}

export function checkAnalyticsText(text: string, file: string): Issue[] {
  const hit = GOOGLE_TAG_PATTERNS.some((pattern) => pattern.test(text));
  if (!hit) return [];
  return [
    error(
      "analytics-reference",
      file,
      "Google Tag, gtag or GTM reference found; analytics may only load through /_design-system/consent.js",
    ),
  ];
}
