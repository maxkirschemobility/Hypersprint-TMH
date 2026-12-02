import type { RuleId } from "./rules.js";

export interface Issue {
  rule: RuleId;
  severity: "error" | "warning";
  file: string;
  line?: number;
  message: string;
}

export interface Report {
  errors: Issue[];
  warnings: Issue[];
}

export function error(
  rule: RuleId,
  file: string,
  message: string,
  line?: number,
): Issue {
  return { rule, severity: "error", file, message, ...(line ? { line } : {}) };
}

export function warning(
  rule: RuleId,
  file: string,
  message: string,
  line?: number,
): Issue {
  return {
    rule,
    severity: "warning",
    file,
    message,
    ...(line ? { line } : {}),
  };
}

export function splitIssues(issues: readonly Issue[]): Report {
  return {
    errors: issues.filter((issue) => issue.severity === "error"),
    warnings: issues.filter((issue) => issue.severity === "warning"),
  };
}

export function formatIssue(issue: Issue): string {
  const location = issue.line ? `${issue.file}:${issue.line}` : issue.file;
  const label = issue.severity === "error" ? "ERROR" : "WARN ";
  return `${label} ${location} [${issue.rule}] ${issue.message}`;
}
