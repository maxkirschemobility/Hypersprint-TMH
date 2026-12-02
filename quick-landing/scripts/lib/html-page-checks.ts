import { checkAnalyticsText, checkCssUrls } from "./css-checks.js";
import {
  allElements,
  attr,
  type Element,
  hasAttr,
  lineOf,
  parseDocument,
  readRobotsMeta,
  textOf,
} from "./html-dom.js";
import { error, type Issue } from "./issues.js";
import {
  checkReference,
  type ReferenceContext,
  type ReferencePurpose,
} from "./references.js";
import {
  BANNED_ELEMENTS,
  CONSENT_SCRIPT_URL,
  FOOTER_MARKER,
  FOOTER_REQUIRED_MARKERS,
  RESOURCE_LINK_RELS,
} from "./rules.js";

/**
 * Applies the page rules from scripts/lib/rules.ts to one HTML document.
 * `file` is the repo-relative path used in messages.
 */
export function checkHtmlPage(
  html: string,
  file: string,
  ctx: ReferenceContext,
): Issue[] {
  const issues: Issue[] = [];
  const fail = (rule: Issue["rule"], message: string, line?: number): void => {
    issues.push(error(rule, file, message, line));
  };
  const checkUrl = (value: string, purpose: ReferencePurpose, line?: number): void => {
    const problem = checkReference(value, purpose, ctx);
    if (problem) fail(problem.rule, problem.message, line);
  };

  const doc = parseDocument(html);
  const elements = allElements(doc);

  const robots = readRobotsMeta(doc);
  if (robots.count !== 1 || robots.directive === null) {
    fail(
      "robots-meta",
      'page needs exactly one <meta name="robots"> with "index" or "noindex"',
    );
  } else if (robots.directive === "invalid") {
    fail(
      "robots-meta",
      'robots content must contain exactly one of "index" or "noindex"',
    );
  }

  const consentIncluded = elements.some(
    (element) =>
      element.tagName === "script" && attr(element, "src") === CONSENT_SCRIPT_URL,
  );
  if (!consentIncluded) {
    fail("consent-script", `page must include <script src="${CONSENT_SCRIPT_URL}">`);
  }

  const footers = elements.filter((element) => hasAttr(element, FOOTER_MARKER));
  const footer = footers[0];
  if (footers.length !== 1 || !footer) {
    fail(
      "footer",
      `page needs exactly one footer marked ${FOOTER_MARKER} (the design-system footer partial)`,
    );
  } else {
    const footerElements = allElements(footer);
    for (const marker of FOOTER_REQUIRED_MARKERS) {
      if (!footerElements.some((element) => hasAttr(element, marker))) {
        fail("footer", `footer is missing the ${marker} element`, lineOf(footer));
      }
    }
  }

  for (const element of elements) {
    const line = lineOf(element);
    checkElement(element, line, checkUrl, fail, file, ctx, issues);
  }

  issues.push(...checkAnalyticsText(html, file));
  return issues;
}

type UrlCheck = (value: string, purpose: ReferencePurpose, line?: number) => void;
type Fail = (rule: Issue["rule"], message: string, line?: number) => void;

function checkElement(
  element: Element,
  line: number | undefined,
  checkUrl: UrlCheck,
  fail: Fail,
  file: string,
  ctx: ReferenceContext,
  issues: Issue[],
): void {
  const tag = element.tagName;

  if (BANNED_ELEMENTS.has(tag)) {
    fail(
      "forbidden-element",
      `<${tag}> is not allowed in v1 (no forms, iframes, embeds or base URLs)`,
      line,
    );
  }
  if (tag === "meta" && attr(element, "http-equiv")?.toLowerCase() === "refresh") {
    fail("forbidden-element", '<meta http-equiv="refresh"> is not allowed', line);
  }

  for (const { name } of element.attrs) {
    if (/^on/i.test(name)) {
      fail(
        "event-handler",
        `attribute "${name}" is not allowed; inline event handlers are blocked by CSP`,
        line,
      );
    }
  }

  const style = attr(element, "style");
  if (style !== undefined) {
    issues.push(...checkCssUrls(style, file, ctx, line));
  }

  switch (tag) {
    case "script": {
      const src = attr(element, "src");
      if (src === undefined) {
        fail(
          "inline-script",
          "inline <script> is not allowed; use a design-system component or a /_design-system/ script",
          line,
        );
      } else {
        checkUrl(src, "script", line);
      }
      return;
    }
    case "style":
      issues.push(...checkCssUrls(textOf(element), file, ctx, line));
      return;
    case "link": {
      const href = attr(element, "href");
      if (href === undefined) return;
      const rels = (attr(element, "rel") ?? "").toLowerCase().split(/\s+/);
      const isResource = rels.some((rel) => RESOURCE_LINK_RELS.includes(rel));
      const isImagePreload =
        rels.includes("preload") && attr(element, "as") === "image";
      checkUrl(href, isImagePreload ? "image" : isResource ? "resource" : "link", line);
      return;
    }
    case "a":
    case "area": {
      const href = attr(element, "href");
      if (href !== undefined) checkUrl(href, "link", line);
      return;
    }
    case "img":
    case "source": {
      const src = attr(element, "src");
      if (src !== undefined) checkUrl(src, "image", line);
      for (const candidate of srcsetUrls(attr(element, "srcset"))) {
        checkUrl(candidate, "image", line);
      }
      return;
    }
    case "video":
    case "audio":
    case "track": {
      const src = attr(element, "src");
      if (src !== undefined) checkUrl(src, "media", line);
      const poster = attr(element, "poster");
      if (poster !== undefined) checkUrl(poster, "image", line);
      return;
    }
    case "use":
    case "image": {
      const href = attr(element, "href");
      if (href !== undefined) checkUrl(href, "image", line);
      return;
    }
    default:
      return;
  }
}

function srcsetUrls(srcset: string | undefined): string[] {
  if (srcset === undefined) return [];
  return srcset
    .split(",")
    .map((candidate) => candidate.trim().split(/\s+/)[0] ?? "")
    .filter((url) => url.length > 0);
}
