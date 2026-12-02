import assert from "node:assert/strict";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { MAX_FILE_BYTES, type RuleId } from "../scripts/lib/rules.js";
import { validateSite } from "../scripts/lib/validate-site.js";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(here, "..");
const fixtures = join(here, "fixtures", "validate");

const FAILING_FIXTURES: Record<string, RuleId> = {
  "page-name-invalid": "page-name",
  "reserved-name": "reserved-name",
  "name-collision": "name-collision",
  "folder-entry-point": "folder-entry-point",
  "top-level-entry": "top-level-entry",
  "file-type": "file-type",
  "file-name": "file-name",
  "hidden-file": "hidden-file",
  "inline-script": "inline-script",
  "event-handler": "event-handler",
  "script-src": "script-src",
  "analytics-reference": "analytics-reference",
  "consent-script": "consent-script",
  footer: "footer",
  "robots-meta": "robots-meta",
  reference: "reference",
  "external-resource": "external-resource",
  "unsafe-url": "unsafe-url",
  "forbidden-element": "forbidden-element",
  "html-validate": "html-validate",
  "svg-safety": "svg-safety",
  "cdn-script-blocked": "script-src",
  "cdn-style-blocked": "external-resource",
  "ui-sdk-style-blocked": "external-resource",
  "single-relative-reference": "reference",
  "design-system-consent-missing": "consent-script",
  "css-external-resource": "external-resource",
};

const scratch: string[] = [];
after(() => {
  for (const dir of scratch) rmSync(dir, { recursive: true, force: true });
});

function scratchCopyOfValid(): string {
  const dir = mkdtempSync(join(tmpdir(), "lp-validate-"));
  scratch.push(dir);
  cpSync(join(fixtures, "valid"), dir, { recursive: true });
  return dir;
}

describe("validate: fixtures", () => {
  it("accepts the valid fixture without errors or warnings", async () => {
    const report = await validateSite(join(fixtures, "valid"));
    assert.deepEqual(report.errors, []);
    assert.deepEqual(report.warnings, []);
  });

  it("accepts images and video from the approved TMH CDN", async () => {
    const report = await validateSite(join(fixtures, "cdn-media-allowed"));
    assert.deepEqual(report.errors, []);
  });

  it("accepts an image preload from the approved TMH CDN", async () => {
    const report = await validateSite(join(fixtures, "cdn-preload-allowed"));
    assert.deepEqual(report.errors, []);
  });

  it("accepts declarative UI SDK scripts and custom elements from ui-sdk.dev", async () => {
    const report = await validateSite(join(fixtures, "ui-sdk-script-allowed"));
    assert.deepEqual(report.errors, []);
  });

  it("warns on placeholder CBID by default and fails in strict consent mode", async () => {
    const dir = join(fixtures, "consent-config-placeholder");
    const betaReport = await validateSite(dir);
    assert.deepEqual(betaReport.errors, []);
    assert.ok(betaReport.warnings.some((issue) => issue.rule === "consent-config"));

    const prodReport = await validateSite(dir, { strictConsent: true });
    assert.ok(prodReport.errors.some((issue) => issue.rule === "consent-config"));
  });

  for (const [name, rule] of Object.entries(FAILING_FIXTURES)) {
    it(`${name} fails with ${rule}`, async () => {
      const report = await validateSite(join(fixtures, name));
      const rules = report.errors.map((issue) => issue.rule);
      assert.ok(
        rules.includes(rule),
        `expected ${rule}, got: ${rules.join(", ") || "no errors"}`,
      );
      for (const issue of report.errors) {
        assert.ok(issue.file.length > 0, "every error names a file");
      }
    });
  }
});

describe("validate: generated cases", () => {
  it("rejects files above the 10 MB limit", async () => {
    const dir = scratchCopyOfValid();
    writeFileSync(
      join(dir, "pages/sample/images/huge.png"),
      Buffer.alloc(MAX_FILE_BYTES + 1),
    );
    const report = await validateSite(dir);
    assert.ok(report.errors.some((issue) => issue.rule === "file-size"));
  });

  it("warns, not fails, on images above 1 MB", async () => {
    const dir = scratchCopyOfValid();
    writeFileSync(
      join(dir, "pages/sample/images/photo.png"),
      Buffer.alloc(1.5 * 1024 * 1024),
    );
    const report = await validateSite(dir);
    assert.deepEqual(report.errors, []);
    assert.ok(report.warnings.some((issue) => issue.rule === "file-size"));
  });

  it("rejects symbolic links in pages", async () => {
    const dir = scratchCopyOfValid();
    mkdirSync(join(dir, "pages/sample"), { recursive: true });
    symlinkSync("/etc/hosts", join(dir, "pages/sample/hosts"));
    const report = await validateSite(dir);
    assert.ok(report.errors.some((issue) => issue.rule === "symlink"));
  });
});

describe("validate: this repository", () => {
  it("passes for the pages, templates and design system in the repo", async () => {
    const report = await validateSite(repoRoot);
    assert.deepEqual(
      report.errors.map((issue) => `${issue.file}: ${issue.message}`),
      [],
    );
  });
});
