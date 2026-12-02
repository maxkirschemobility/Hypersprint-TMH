import { existsSync, statSync } from "node:fs";
import { isAbsolute, join, posix, relative } from "node:path";
import type { PageUnit } from "./discover.js";
import type { RuleId } from "./rules.js";
import {
  APPROVED_MEDIA_ORIGINS,
  APPROVED_SCRIPT_ORIGINS,
  DESIGN_SYSTEM_URL_PREFIX,
} from "./rules.js";

export type ReferencePurpose = "link" | "resource" | "image" | "media" | "script";

export interface ReferenceContext {
  unit: PageUnit;
  /** Folder of the file holding the reference, relative to the unit folder. */
  fileDir: string;
  /** Absolute path of design-system/assets, served at /_design-system/. */
  designSystemAbs: string;
}

export interface ReferenceProblem {
  rule: RuleId;
  message: string;
}

const SCHEME_PATTERN = /^([a-z][a-z0-9+.-]*):/i;
const DATA_IMAGE_PATTERN = /^data:image\/(png|jpeg|gif|webp|avif)[;,]/i;

export function checkReference(
  raw: string,
  purpose: ReferencePurpose,
  ctx: ReferenceContext,
): ReferenceProblem | null {
  const value = raw.trim();
  if (value === "") {
    return purpose === "link"
      ? null
      : { rule: "reference", message: "empty URL in a resource reference" };
  }
  if (value.startsWith("#")) return null;

  const scheme = SCHEME_PATTERN.exec(value)?.[1]?.toLowerCase();
  if (scheme) return checkScheme(scheme, value, purpose);
  if (value.startsWith("//")) {
    return purpose === "link" ? null : externalProblem(value, purpose);
  }

  const pathPart = value.split(/[?#]/, 1)[0] ?? "";
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathPart);
  } catch {
    return { rule: "reference", message: `malformed URL "${value}"` };
  }

  if (decoded.startsWith("/")) {
    if (!decoded.startsWith(DESIGN_SYSTEM_URL_PREFIX)) {
      return {
        rule: "reference",
        message: `"${value}" is an absolute path outside ${DESIGN_SYSTEM_URL_PREFIX}; pages may not link to other pages or site paths`,
      };
    }
    const rel = decoded.slice(DESIGN_SYSTEM_URL_PREFIX.length);
    return checkFileInside(ctx.designSystemAbs, rel, value, purpose);
  }

  if (ctx.unit.kind === "single") {
    return {
      rule: "reference",
      message: `single pages cannot reference relative files ("${value}"); use ${DESIGN_SYSTEM_URL_PREFIX} paths or a full URL for links`,
    };
  }
  const folderAbs = ctx.unit.folderAbs;
  if (!folderAbs) {
    return {
      rule: "reference",
      message: `"${value}" has no folder to resolve against`,
    };
  }
  const joined = posix.normalize(posix.join(ctx.fileDir, decoded));
  return checkFileInside(folderAbs, joined, value, purpose);
}

function checkScheme(
  scheme: string,
  value: string,
  purpose: ReferencePurpose,
): ReferenceProblem | null {
  if (scheme === "mailto" || scheme === "tel") {
    return purpose === "link"
      ? null
      : { rule: "unsafe-url", message: `"${scheme}:" is only allowed in links` };
  }
  if (scheme === "http" || scheme === "https") {
    return purpose === "link" ? null : externalProblem(value, purpose);
  }
  if (scheme === "data") {
    if (purpose === "image" && DATA_IMAGE_PATTERN.test(value)) return null;
    return {
      rule: "unsafe-url",
      message: "data: URLs are only allowed as inline images",
    };
  }
  return {
    rule: "unsafe-url",
    message: `"${scheme}:" URLs are not allowed`,
  };
}

function externalProblem(
  value: string,
  purpose: ReferencePurpose,
): ReferenceProblem | null {
  if (purpose === "script") {
    if (isApprovedScriptUrl(value)) return null;
    return {
      rule: "script-src",
      message: `script "${value}" is outside ${DESIGN_SYSTEM_URL_PREFIX}; third-party scripts go through the design system`,
    };
  }
  if (purpose !== "link" && purpose !== "resource" && isApprovedMediaUrl(value)) {
    return null;
  }
  return {
    rule: "external-resource",
    message: `${purpose} "${value}" loads from another origin; CSP only allows this site's own assets`,
  };
}

function isApprovedMediaUrl(value: string): boolean {
  return APPROVED_MEDIA_ORIGINS.some(
    (origin) => value === origin || value.startsWith(`${origin}/`),
  );
}

function isApprovedScriptUrl(value: string): boolean {
  return APPROVED_SCRIPT_ORIGINS.some(
    (origin) => value === origin || value.startsWith(`${origin}/`),
  );
}

function checkFileInside(
  baseAbs: string,
  rel: string,
  value: string,
  purpose: ReferencePurpose,
): ReferenceProblem | null {
  const targetAbs = join(baseAbs, rel);
  const inside = relative(baseAbs, targetAbs);
  if (inside.startsWith("..") || isAbsolute(inside)) {
    return { rule: "reference", message: `"${value}" points outside its folder` };
  }
  if (!existsSync(targetAbs)) {
    return { rule: "reference", message: `"${value}" does not resolve to a file` };
  }
  const stats = statSync(targetAbs);
  if (stats.isDirectory()) {
    if (purpose !== "link") {
      return { rule: "reference", message: `"${value}" is a folder, not a file` };
    }
    if (!existsSync(join(targetAbs, "index.html"))) {
      return {
        rule: "reference",
        message: `"${value}" is a folder without index.html`,
      };
    }
    return null;
  }
  if (!stats.isFile()) {
    return { rule: "reference", message: `"${value}" is not a regular file` };
  }
  return null;
}
