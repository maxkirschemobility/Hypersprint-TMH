import { createHash } from "node:crypto";
import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, posix } from "node:path";
import { allElements, attr, type Element, parseDocument } from "./html-dom.js";
import { CONSENT_SCRIPT_URL, RESOURCE_LINK_RELS } from "./rules.js";

const HASH_LENGTH = 8;
const SCHEME_PATTERN = /^[a-z][a-z0-9+.-]*:/i;
const CSS_URL_OR_COMMENT =
  /\/\*[\s\S]*?\*\/|url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s'"]*))\s*\)|(@import\s+)(?:"([^"]*)"|'([^']*)')/gi;

interface TextEdit {
  start: number;
  end: number;
  replacement: string;
}

/**
 * Appends `?v=<sha256>` to every local static asset reference in a built site.
 * Hashes bottom-up (leaf assets -> CSS/JS -> HTML) so changing a font or image
 * also changes the hash of the stylesheet that references it.
 */
export function bustAssetCaches(outDirAbs: string): void {
  const files = collectFiles(outDirAbs);
  const hashes = new Map<string, string>();
  const visiting = new Set<string>();
  const consentRel = CONSENT_SCRIPT_URL.replace(/^\/+/, "");

  const hashOf = (rel: string): string => {
    const cached = hashes.get(rel);
    if (cached !== undefined) return cached;

    const abs = join(outDirAbs, rel);
    if (visiting.has(rel)) {
      return sha256Short(readFileSync(abs));
    }
    visiting.add(rel);

    if (rel.endsWith(".css")) {
      const original = readFileSync(abs, "utf8");
      const rewritten = rewriteCss(original, rel, resolveAndVersion);
      if (rewritten !== original) writeFileSync(abs, rewritten, "utf8");
    } else if (rel === consentRel) {
      const original = readFileSync(abs, "utf8");
      const rewritten = rewriteConsentScript(original, rel, resolveAndVersion);
      if (rewritten !== original) writeFileSync(abs, rewritten, "utf8");
    }

    const digest = sha256Short(readFileSync(abs));
    visiting.delete(rel);
    hashes.set(rel, digest);
    return digest;
  };

  const resolveAndVersion = (rawUrl: string, sourceRel: string): string => {
    const trimmed = rawUrl.trim();
    if (
      trimmed === "" ||
      trimmed.startsWith("#") ||
      trimmed.startsWith("//") ||
      SCHEME_PATTERN.test(trimmed)
    ) {
      return rawUrl;
    }

    const hashIdx = trimmed.indexOf("#");
    const beforeHash = hashIdx === -1 ? trimmed : trimmed.slice(0, hashIdx);
    const fragment = hashIdx === -1 ? "" : trimmed.slice(hashIdx);

    const queryIdx = beforeHash.indexOf("?");
    const pathPart = queryIdx === -1 ? beforeHash : beforeHash.slice(0, queryIdx);
    const queryPart = queryIdx === -1 ? "" : beforeHash.slice(queryIdx + 1);
    if (pathPart === "") return rawUrl;

    let decoded: string;
    try {
      decoded = decodeURIComponent(pathPart);
    } catch {
      return rawUrl;
    }

    const targetRel = decoded.startsWith("/")
      ? posix.normalize(decoded.slice(1))
      : posix.normalize(posix.join(posix.dirname(sourceRel), decoded));

    if (
      targetRel === "" ||
      targetRel === "." ||
      targetRel.startsWith("..") ||
      targetRel.endsWith(".html")
    ) {
      return rawUrl;
    }

    const targetAbs = join(outDirAbs, targetRel);
    if (!existsSync(targetAbs) || !statSync(targetAbs).isFile()) {
      return rawUrl;
    }

    const params = new URLSearchParams(queryPart);
    params.set("v", hashOf(targetRel));
    return `${pathPart}?${params.toString()}${fragment}`;
  };

  for (const rel of files) {
    if (rel.endsWith(".css") || rel === consentRel) {
      hashOf(rel);
    }
  }

  for (const rel of files) {
    if (!rel.endsWith(".html")) continue;
    const abs = join(outDirAbs, rel);
    const original = readFileSync(abs, "utf8");
    const rewritten = rewriteHtml(original, rel, resolveAndVersion);
    if (rewritten !== original) writeFileSync(abs, rewritten, "utf8");
  }
}

type UrlRewriter = (rawUrl: string, sourceRel: string) => string;

function rewriteCss(css: string, sourceRel: string, rewriteUrl: UrlRewriter): string {
  return css.replace(
    CSS_URL_OR_COMMENT,
    (
      match,
      dqUrl: string | undefined,
      sqUrl: string | undefined,
      bareUrl: string | undefined,
      importPrefix: string | undefined,
      importDq: string | undefined,
      importSq: string | undefined,
    ) => {
      if (match.startsWith("/*")) return match;
      if (importPrefix !== undefined) {
        if (importDq !== undefined) {
          return `${importPrefix}"${rewriteUrl(importDq, sourceRel)}"`;
        }
        if (importSq !== undefined) {
          return `${importPrefix}'${rewriteUrl(importSq, sourceRel)}'`;
        }
        return match;
      }
      if (dqUrl !== undefined) return `url("${rewriteUrl(dqUrl, sourceRel)}")`;
      if (sqUrl !== undefined) return `url('${rewriteUrl(sqUrl, sourceRel)}')`;
      if (bareUrl !== undefined) return `url(${rewriteUrl(bareUrl, sourceRel)})`;
      return match;
    },
  );
}

function rewriteConsentScript(
  js: string,
  sourceRel: string,
  rewriteUrl: UrlRewriter,
): string {
  return js.replace(
    /(["'])(\/_design-system\/analytics\.js)\1/g,
    (_match, quote: string, url: string) =>
      `${quote}${rewriteUrl(url, sourceRel)}${quote}`,
  );
}

function rewriteHtml(html: string, sourceRel: string, rewriteUrl: UrlRewriter): string {
  const doc = parseDocument(html);
  const edits: TextEdit[] = [];

  for (const element of allElements(doc)) {
    const styleAttr = attr(element, "style");
    if (styleAttr !== undefined) {
      const updated = rewriteCss(styleAttr, sourceRel, rewriteUrl);
      if (updated !== styleAttr) {
        pushAttrEdit(edits, html, element, "style", updated);
      }
    }

    switch (element.tagName) {
      case "script":
        rewriteSingleAttr(edits, html, element, "src", sourceRel, rewriteUrl);
        break;
      case "style":
        for (const child of element.childNodes) {
          if (
            "value" in child &&
            typeof child.value === "string" &&
            child.sourceCodeLocation
          ) {
            const updated = rewriteCss(child.value, sourceRel, rewriteUrl);
            if (updated !== child.value) {
              edits.push({
                start: child.sourceCodeLocation.startOffset,
                end: child.sourceCodeLocation.endOffset,
                replacement: updated,
              });
            }
          }
        }
        break;
      case "link": {
        const rels = (attr(element, "rel") ?? "").toLowerCase().split(/\s+/);
        if (rels.some((rel) => RESOURCE_LINK_RELS.includes(rel))) {
          rewriteSingleAttr(edits, html, element, "href", sourceRel, rewriteUrl);
        }
        break;
      }
      case "img":
      case "source":
        rewriteSingleAttr(edits, html, element, "src", sourceRel, rewriteUrl);
        rewriteSrcsetAttr(edits, html, element, sourceRel, rewriteUrl);
        break;
      case "video":
      case "audio":
      case "track":
        rewriteSingleAttr(edits, html, element, "src", sourceRel, rewriteUrl);
        rewriteSingleAttr(edits, html, element, "poster", sourceRel, rewriteUrl);
        break;
      case "use":
      case "image":
        rewriteSingleAttr(edits, html, element, "href", sourceRel, rewriteUrl);
        rewriteSingleAttr(edits, html, element, "xlink:href", sourceRel, rewriteUrl);
        break;
      default:
        break;
    }
  }

  return applyEdits(html, edits);
}

function rewriteSingleAttr(
  edits: TextEdit[],
  html: string,
  element: Element,
  name: string,
  sourceRel: string,
  rewriteUrl: UrlRewriter,
): void {
  const value = attr(element, name);
  if (value === undefined) return;
  const updated = rewriteUrl(value, sourceRel);
  if (updated !== value) {
    pushAttrEdit(edits, html, element, name, updated);
  }
}

function rewriteSrcsetAttr(
  edits: TextEdit[],
  html: string,
  element: Element,
  sourceRel: string,
  rewriteUrl: UrlRewriter,
): void {
  const value = attr(element, "srcset");
  if (value === undefined) return;
  const updated = value
    .split(",")
    .map((candidate) => {
      const match = /^(\s*)(\S+)([\s\S]*)$/.exec(candidate);
      if (!match) return candidate;
      const [, leading, url, rest] = match;
      return `${leading ?? ""}${rewriteUrl(url ?? "", sourceRel)}${rest ?? ""}`;
    })
    .join(",");
  if (updated !== value) {
    pushAttrEdit(edits, html, element, "srcset", updated);
  }
}

function pushAttrEdit(
  edits: TextEdit[],
  html: string,
  element: Element,
  name: string,
  newValue: string,
): void {
  const loc = element.sourceCodeLocation?.attrs?.[name];
  if (!loc) return;
  const raw = html.slice(loc.startOffset, loc.endOffset);
  const eq = raw.indexOf("=");
  if (eq === -1) return;

  const prefix = raw.slice(0, eq + 1);
  const afterEq = raw.slice(eq + 1);
  const leadingSpace = /^\s*/.exec(afterEq)?.[0] ?? "";
  const valueToken = afterEq.slice(leadingSpace.length);

  let replacement: string;
  if (valueToken.startsWith('"') && valueToken.endsWith('"')) {
    replacement = `${prefix}${leadingSpace}"${escapeAttr(newValue, '"')}"`;
  } else if (valueToken.startsWith("'") && valueToken.endsWith("'")) {
    replacement = `${prefix}${leadingSpace}'${escapeAttr(newValue, "'")}'`;
  } else {
    replacement = `${prefix}${leadingSpace}"${escapeAttr(newValue, '"')}"`;
  }

  edits.push({ start: loc.startOffset, end: loc.endOffset, replacement });
}

function escapeAttr(value: string, quote: '"' | "'"): string {
  const escaped = value.replace(/&/g, "&amp;");
  return quote === '"'
    ? escaped.replace(/"/g, "&quot;")
    : escaped.replace(/'/g, "&#39;");
}

function applyEdits(source: string, edits: readonly TextEdit[]): string {
  if (edits.length === 0) return source;
  const sorted = [...edits].sort((a, b) => b.start - a.start);
  let out = source;
  for (const edit of sorted) {
    out = out.slice(0, edit.start) + edit.replacement + out.slice(edit.end);
  }
  return out;
}

function collectFiles(dirAbs: string, prefix = ""): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dirAbs, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const abs = join(dirAbs, entry.name);
    if (entry.isDirectory()) {
      found.push(...collectFiles(abs, rel));
    } else if (entry.isFile()) {
      found.push(rel);
    }
  }
  return found;
}

function sha256Short(content: Buffer): string {
  return createHash("sha256").update(content).digest("hex").slice(0, HASH_LENGTH);
}
