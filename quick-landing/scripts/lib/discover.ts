import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { error, type Issue, warning } from "./issues.js";
import {
  ALLOWED_EXTENSIONS,
  IMAGE_EXTENSIONS,
  IMAGE_WARN_BYTES,
  MAX_FILE_BYTES,
  PAGE_NAME_MAX_LENGTH,
  PAGE_NAME_PATTERN,
  PATH_SEGMENT_PATTERN,
  RESERVED_PAGE_NAMES,
} from "./rules.js";

export interface PageUnit {
  kind: "single" | "folder";
  name: string;
  /** Repo-relative path of the entry HTML file, e.g. `pages/eyond.html`. */
  entryPath: string;
  /** Absolute folder for folder units. */
  folderAbs?: string;
  /** Repo-relative folder for folder units, e.g. `pages/solar-manager`. */
  folderRepo?: string;
  checkName: boolean;
}

export interface ScannedFile {
  absPath: string;
  repoPath: string;
  /** Path relative to the scanned root, always with forward slashes. */
  relPath: string;
  ext: string;
  size: number;
}

export interface Discovery<T> {
  items: T[];
  issues: Issue[];
}

export function nameProblem(
  name: string,
): { rule: "page-name" | "reserved-name"; message: string } | null {
  if (name.length > PAGE_NAME_MAX_LENGTH) {
    return {
      rule: "page-name",
      message: `page name is longer than ${PAGE_NAME_MAX_LENGTH} characters`,
    };
  }
  if (!PAGE_NAME_PATTERN.test(name)) {
    return {
      rule: "page-name",
      message: "page name must be lowercase kebab-case (a-z, 0-9, single hyphens)",
    };
  }
  if (RESERVED_PAGE_NAMES.includes(name)) {
    return {
      rule: "reserved-name",
      message: `"${name}" is a reserved name (platform path)`,
    };
  }
  return null;
}

export function discoverUnits(
  rootAbs: string,
  dirRepo: string,
  checkName: boolean,
): Discovery<PageUnit> {
  const dirAbs = join(rootAbs, dirRepo);
  const issues: Issue[] = [];
  const units: PageUnit[] = [];
  if (!existsSync(dirAbs)) return { items: units, issues };

  for (const entry of readdirSync(dirAbs, { withFileTypes: true })) {
    const repo = `${dirRepo}/${entry.name}`;
    const abs = join(dirAbs, entry.name);

    if (entry.isSymbolicLink()) {
      issues.push(error("symlink", repo, "symbolic links are not allowed in pages"));
      continue;
    }
    if (entry.name.startsWith(".")) {
      issues.push(error("hidden-file", repo, "hidden files are not allowed"));
      continue;
    }
    if (entry.isDirectory()) {
      const entryAbs = join(abs, "index.html");
      if (!existsSync(entryAbs)) {
        issues.push(
          error(
            "folder-entry-point",
            repo,
            "folder page needs an index.html at its root",
          ),
        );
        continue;
      }
      units.push({
        kind: "folder",
        name: entry.name,
        entryPath: `${repo}/index.html`,
        folderAbs: abs,
        folderRepo: repo,
        checkName,
      });
      continue;
    }
    if (entry.isFile() && entry.name.endsWith(".html")) {
      units.push({
        kind: "single",
        name: entry.name.slice(0, -".html".length),
        entryPath: repo,
        checkName,
      });
      continue;
    }
    issues.push(
      error(
        "top-level-entry",
        repo,
        "only <name>.html files and <name>/ folders are allowed here",
      ),
    );
  }

  if (checkName) {
    issues.push(...namingIssues(units));
  }
  return { items: units, issues };
}

function namingIssues(units: readonly PageUnit[]): Issue[] {
  const issues: Issue[] = [];
  const counts = new Map<string, number>();
  for (const unit of units) {
    counts.set(unit.name, (counts.get(unit.name) ?? 0) + 1);
  }
  for (const unit of units) {
    const problem = nameProblem(unit.name);
    if (problem) {
      issues.push(error(problem.rule, unit.entryPath, problem.message));
    }
    if ((counts.get(unit.name) ?? 0) > 1) {
      issues.push(
        error(
          "name-collision",
          unit.entryPath,
          `page name "${unit.name}" is used by both pages/${unit.name}.html and pages/${unit.name}/`,
        ),
      );
    }
  }
  return issues;
}

/**
 * Walks a tree and checks every file: symlinks, hidden names, URL-safe path
 * segments, allowed extensions, and size. Repo paths are used for messages.
 */
export function scanTree(
  absRoot: string,
  repoRoot: string,
  relPrefix = "",
): Discovery<ScannedFile> {
  const items: ScannedFile[] = [];
  const issues: Issue[] = [];

  for (const entry of readdirSync(absRoot, { withFileTypes: true })) {
    const abs = join(absRoot, entry.name);
    const repo = `${repoRoot}/${entry.name}`;
    const rel = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;

    if (entry.isSymbolicLink()) {
      issues.push(error("symlink", repo, "symbolic links are not allowed"));
      continue;
    }
    if (entry.name.startsWith(".")) {
      issues.push(error("hidden-file", repo, "hidden files are not allowed"));
      continue;
    }
    if (entry.isDirectory()) {
      if (!PATH_SEGMENT_PATTERN.test(entry.name)) {
        issues.push(
          error(
            "file-name",
            repo,
            "folder names must be lowercase a-z, 0-9, '-', '.', '_' (URL-safe)",
          ),
        );
      }
      const nested = scanTree(abs, repo, rel);
      items.push(...nested.items);
      issues.push(...nested.issues);
      continue;
    }
    if (!entry.isFile()) continue;

    const dot = entry.name.lastIndexOf(".");
    const stem = dot > 0 ? entry.name.slice(0, dot) : entry.name;
    const ext = dot > 0 ? entry.name.slice(dot + 1) : "";

    if (!ext) {
      issues.push(
        error(
          "file-type",
          repo,
          `file has no extension; allowed types are ${ALLOWED_EXTENSIONS.join(", ")}`,
        ),
      );
      continue;
    }
    if (!PATH_SEGMENT_PATTERN.test(stem) || !PATH_SEGMENT_PATTERN.test(ext)) {
      issues.push(
        error(
          "file-name",
          repo,
          "file names must be lowercase a-z, 0-9, '-', '.', '_' (URL-safe)",
        ),
      );
    }
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      issues.push(
        error(
          "file-type",
          repo,
          `".${ext}" files are not allowed; allowed types are ${ALLOWED_EXTENSIONS.join(", ")}`,
        ),
      );
      continue;
    }

    const size = statSync(abs).size;
    if (size > MAX_FILE_BYTES) {
      issues.push(
        error(
          "file-size",
          repo,
          `file is ${formatMegabytes(size)} MB; the limit is ${formatMegabytes(MAX_FILE_BYTES)} MB`,
        ),
      );
    } else if (IMAGE_EXTENSIONS.includes(ext) && size > IMAGE_WARN_BYTES) {
      issues.push(
        warning(
          "file-size",
          repo,
          `image is ${formatMegabytes(size)} MB; export WebP/AVIF below 1 MB`,
        ),
      );
    }
    items.push({ absPath: abs, repoPath: repo, relPath: rel, ext, size });
  }
  return { items, issues };
}

export function scanSingleFile(
  absPath: string,
  repoPath: string,
): Discovery<ScannedFile> {
  const size = statSync(absPath).size;
  const issues: Issue[] = [];
  if (size > MAX_FILE_BYTES) {
    issues.push(
      error(
        "file-size",
        repoPath,
        `file is ${formatMegabytes(size)} MB; the limit is ${formatMegabytes(MAX_FILE_BYTES)} MB`,
      ),
    );
  }
  const name = repoPath.split("/").pop() ?? repoPath;
  return {
    items: [
      {
        absPath,
        repoPath,
        relPath: name,
        ext: name.split(".").pop() ?? "",
        size,
      },
    ],
    issues,
  };
}

export function formatMegabytes(bytes: number): string {
  return (bytes / (1024 * 1024)).toFixed(2);
}
