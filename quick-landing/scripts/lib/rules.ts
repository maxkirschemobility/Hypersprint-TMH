export const PAGES_DIR = "pages";
export const TEMPLATES_DIR = "design-system/templates";
export const ASSETS_DIR = "design-system/assets";
export const COMPONENTS_DIR = "design-system/components";

export const DESIGN_SYSTEM_URL_PREFIX = "/_design-system/";
export const CONSENT_SCRIPT_URL = "/_design-system/consent.js";

export const PAGE_NAME_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const PAGE_NAME_MAX_LENGTH = 60;
export const RESERVED_PAGE_NAMES: readonly string[] = [
  "healthz",
  "robots",
  "sitemap",
  "errors",
  "assets",
  "design-system",
  "favicon",
];

export const PATH_SEGMENT_PATTERN = /^[a-z0-9]+(?:[._-][a-z0-9]+)*$/;

export const ALLOWED_EXTENSIONS: readonly string[] = [
  "html",
  "css",
  "js",
  "svg",
  "png",
  "jpg",
  "webp",
  "avif",
  "gif",
  "ico",
  "woff2",
  "mp4",
  "webm",
  "pdf",
];

export const IMAGE_EXTENSIONS: readonly string[] = [
  "png",
  "jpg",
  "webp",
  "avif",
  "gif",
];

export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const IMAGE_WARN_BYTES = 1024 * 1024;

export const FOOTER_MARKER = "data-lp-footer";
export const FOOTER_REQUIRED_MARKERS: readonly string[] = [
  "data-lp-cookie-settings",
  "data-lp-imprint",
  "data-lp-privacy",
];

// Elements that either run code, frame other content, or change how relative
// URLs resolve. v1 has no backend and no embeds, so none of them belong here.
export const BANNED_ELEMENTS: ReadonlySet<string> = new Set([
  "form",
  "iframe",
  "frame",
  "frameset",
  "object",
  "embed",
  "base",
]);

export const RESOURCE_LINK_RELS: readonly string[] = [
  "stylesheet",
  "icon",
  "apple-touch-icon",
  "mask-icon",
  "preload",
  "prefetch",
  "modulepreload",
  "manifest",
];

// Origins approved for images, video, and preloads only. Scripts, styles, and
// fonts still come from this site alone. Must match the CSP in docker/nginx.conf.
export const APPROVED_MEDIA_ORIGINS: readonly string[] = [
  "https://cdn-website.mobilityhouse.com",
];

// Origins approved for declarative UI component scripts (e.g. ui-sdk web
// components). Styles still come from this site alone so pages stay on the TMH
// design system. Must match script-src in docker/nginx.conf.
export const APPROVED_SCRIPT_ORIGINS: readonly string[] = ["https://ui-sdk.dev"];

export const GOOGLE_TAG_PATTERNS: readonly RegExp[] = [
  /googletagmanager|google-analytics\.com|\bgtag\b|\bGTM-[A-Z0-9]+/i,
  /\bG-[A-Z0-9]{8,}\b/,
];

export type RuleId =
  | "page-name"
  | "reserved-name"
  | "name-collision"
  | "top-level-entry"
  | "folder-entry-point"
  | "file-type"
  | "file-name"
  | "file-size"
  | "symlink"
  | "hidden-file"
  | "inline-script"
  | "event-handler"
  | "script-src"
  | "analytics-reference"
  | "consent-script"
  | "footer"
  | "robots-meta"
  | "reference"
  | "external-resource"
  | "unsafe-url"
  | "forbidden-element"
  | "html-validate"
  | "svg-safety"
  | "consent-config";
