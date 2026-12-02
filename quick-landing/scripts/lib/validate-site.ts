import { existsSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";
import { checkConsentConfig } from "./consent-config-check.js";
import { checkAnalyticsText, checkCssUrls } from "./css-checks.js";
import {
  discoverUnits,
  type PageUnit,
  type ScannedFile,
  scanSingleFile,
  scanTree,
} from "./discover.js";
import { checkHtmlPage } from "./html-page-checks.js";
import { checkHtmlValidity } from "./html-validate-check.js";
import { error, type Issue, type Report, splitIssues } from "./issues.js";
import type { ReferenceContext } from "./references.js";
import { ASSETS_DIR, CONSENT_SCRIPT_URL, PAGES_DIR, TEMPLATES_DIR } from "./rules.js";
import { checkSvg } from "./svg-checks.js";

export interface ValidateOptions {
  strictConsent?: boolean;
}

export async function validateSite(
  rootAbs: string,
  options: ValidateOptions = {},
): Promise<Report> {
  const issues: Issue[] = [];
  const assetsAbs = join(rootAbs, ASSETS_DIR);

  if (!existsSync(join(assetsAbs, "consent.js"))) {
    issues.push(
      error(
        "consent-script",
        `${ASSETS_DIR}/consent.js`,
        `the design system must provide consent.js (served at ${CONSENT_SCRIPT_URL})`,
      ),
    );
  }

  const consentAbs = join(assetsAbs, "consent.js");
  if (existsSync(consentAbs)) {
    issues.push(
      ...checkConsentConfig(
        readFileSync(consentAbs, "utf8"),
        `${ASSETS_DIR}/consent.js`,
        options.strictConsent,
      ),
    );
  }

  if (existsSync(assetsAbs)) {
    const assets = scanTree(assetsAbs, ASSETS_DIR);
    issues.push(...assets.issues);
    for (const file of assets.items) {
      if (file.ext === "svg") {
        issues.push(...checkSvg(readFileSync(file.absPath, "utf8"), file.repoPath));
      }
    }
  }

  for (const [dirRepo, checkName] of [
    [PAGES_DIR, true],
    [TEMPLATES_DIR, false],
  ] as const) {
    const discovered = discoverUnits(rootAbs, dirRepo, checkName);
    issues.push(...discovered.issues);
    for (const unit of discovered.items) {
      issues.push(...(await checkUnit(unit, rootAbs, assetsAbs)));
    }
  }

  return splitIssues(issues);
}

async function checkUnit(
  unit: PageUnit,
  rootAbs: string,
  assetsAbs: string,
): Promise<Issue[]> {
  const scanned =
    unit.kind === "single"
      ? scanSingleFile(join(rootAbs, unit.entryPath), unit.entryPath)
      : scanTree(unit.folderAbs ?? "", unit.folderRepo ?? "");

  const issues: Issue[] = [...scanned.issues];
  for (const file of scanned.items) {
    const ctx: ReferenceContext = {
      unit,
      fileDir: fileDirOf(file, unit),
      designSystemAbs: assetsAbs,
    };
    issues.push(...(await checkFile(file, ctx)));
  }
  return issues;
}

function fileDirOf(file: ScannedFile, unit: PageUnit): string {
  if (unit.kind === "single" || !file.relPath.includes("/")) return "";
  return posix.dirname(file.relPath);
}

async function checkFile(file: ScannedFile, ctx: ReferenceContext): Promise<Issue[]> {
  const text = readFileSync(file.absPath, "utf8");
  switch (file.ext) {
    case "html":
      return [
        ...checkHtmlPage(text, file.repoPath, ctx),
        ...(await checkHtmlValidity(text, file.repoPath)),
      ];
    case "css":
      return [
        ...checkCssUrls(text, file.repoPath, ctx),
        ...checkAnalyticsText(text, file.repoPath),
      ];
    case "js":
      return checkAnalyticsText(text, file.repoPath);
    case "svg":
      return [
        ...checkSvg(text, file.repoPath),
        ...checkAnalyticsText(text, file.repoPath),
      ];
    default:
      return [];
  }
}
