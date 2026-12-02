import { error, type Issue, warning } from "./issues.js";

const PLACEHOLDER_CBID = "00000000-0000-0000-0000-000000000000";

export function checkConsentConfig(
  source: string,
  file: string,
  strict = false,
): Issue[] {
  if (!source.includes(PLACEHOLDER_CBID)) return [];
  const issue = strict ? error : warning;
  return [
    issue(
      "consent-config",
      file,
      "Cookiebot domain group ID is still the placeholder; set the real CBID before shipping to prod",
    ),
  ];
}
