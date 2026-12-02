import { HtmlValidate } from "html-validate";
import { error, type Issue } from "./issues.js";

const validator = new HtmlValidate({
  extends: ["html-validate:recommended"],
  rules: {
    "no-inline-style": "off",
    // Muted looping hero videos are allowed on marketing pages.
    "no-autoplay": "off",
  },
});

export async function checkHtmlValidity(html: string, file: string): Promise<Issue[]> {
  const report = await validator.validateString(html, file);
  return report.results.flatMap((result) =>
    result.messages
      .filter((message) => message.severity === 2)
      .map((message) =>
        error(
          "html-validate",
          file,
          `${message.message} (${message.ruleId})`,
          message.line,
        ),
      ),
  );
}
