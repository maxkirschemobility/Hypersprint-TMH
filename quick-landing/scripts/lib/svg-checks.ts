import { allElements, lineOf, parseDocument, textOf } from "./html-dom.js";
import { error, type Issue } from "./issues.js";

const REFERENCE_ATTR = /(^|:)(href|src|data|action)$/i;
const EVENT_ATTR = /^on/i;

/**
 * An SVG opened directly is a document on this origin, so it must not be able
 * to run script or load anything from elsewhere.
 */
export function checkSvg(svg: string, file: string): Issue[] {
  const issues: Issue[] = [];
  const report = (message: string, line?: number) =>
    issues.push(error("svg-safety", file, message, line));

  if (/<!ENTITY/i.test(svg)) {
    report("XML entity declarations are not allowed in SVG");
  }

  const root = parseDocument(svg);
  for (const element of allElements(root)) {
    const tag = element.tagName.toLowerCase();
    const line = lineOf(element);
    if (tag === "script") {
      report("<script> is not allowed in SVG", line);
    }
    if (tag === "foreignobject") {
      report("<foreignObject> is not allowed in SVG", line);
    }
    for (const { name, value } of element.attrs) {
      if (EVENT_ATTR.test(name)) {
        report(`event attribute "${name}" is not allowed in SVG`, line);
      }
      if (REFERENCE_ATTR.test(name) && !value.trim().startsWith("#")) {
        report(
          `"${name}" references "${value}"; SVG may only reference its own fragments`,
          line,
        );
      }
      if (/javascript:/i.test(value)) {
        report(`"${name}" contains a javascript: URL`, line);
      }
    }
    if (tag === "style") {
      checkSvgStyle(textOf(element), report, line);
    }
  }
  return issues;
}

function checkSvgStyle(
  css: string,
  report: (message: string, line?: number) => void,
  line?: number,
): void {
  if (/@import/i.test(css)) {
    report("@import is not allowed in SVG styles", line);
  }
  for (const match of css.matchAll(/url\(\s*['"]?([^'")\s]*)/gi)) {
    if (!(match[1] ?? "").startsWith("#")) {
      report(`SVG style loads "${match[1]}"; only fragments are allowed`, line);
    }
  }
}
