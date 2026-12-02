import { type DefaultTreeAdapterMap, parse } from "parse5";

export type Document = DefaultTreeAdapterMap["document"];
export type Element = DefaultTreeAdapterMap["element"];

type ChildNode = DefaultTreeAdapterMap["childNode"];

export function parseDocument(html: string): Document {
  return parse(html, { sourceCodeLocationInfo: true });
}

export function isElement(node: ChildNode): node is Element {
  return "tagName" in node;
}

export function allElements(root: { childNodes: ChildNode[] }): Element[] {
  const found: Element[] = [];
  const visit = (nodes: ChildNode[]): void => {
    for (const node of nodes) {
      if (!isElement(node)) continue;
      found.push(node);
      visit(node.childNodes);
      if (node.tagName === "template" && "content" in node) {
        visit(node.content.childNodes);
      }
    }
  };
  visit(root.childNodes);
  return found;
}

export function attr(element: Element, name: string): string | undefined {
  return element.attrs.find((item) => item.name === name)?.value;
}

export function hasAttr(element: Element, name: string): boolean {
  return element.attrs.some((item) => item.name === name);
}

export function lineOf(element: Element): number | undefined {
  return element.sourceCodeLocation?.startLine;
}

export function textOf(element: Element): string {
  const parts: string[] = [];
  const visit = (nodes: ChildNode[]): void => {
    for (const node of nodes) {
      if ("value" in node && typeof node.value === "string") {
        parts.push(node.value);
      }
      if (isElement(node)) visit(node.childNodes);
    }
  };
  visit(element.childNodes);
  return parts.join("");
}

export type RobotsDirective = "index" | "noindex" | "invalid" | null;

export interface RobotsMeta {
  count: number;
  directive: RobotsDirective;
}

export function readRobotsMeta(doc: Document): RobotsMeta {
  const metas = allElements(doc).filter(
    (element) =>
      element.tagName === "meta" &&
      attr(element, "name")?.trim().toLowerCase() === "robots",
  );
  const first = metas[0];
  if (metas.length !== 1 || !first) {
    return { count: metas.length, directive: null };
  }
  const tokens = (attr(first, "content") ?? "")
    .split(",")
    .map((token) => token.trim().toLowerCase());
  const hasIndex = tokens.includes("index");
  const hasNoindex = tokens.includes("noindex");
  if (hasIndex === hasNoindex) {
    return { count: 1, directive: "invalid" };
  }
  return { count: 1, directive: hasNoindex ? "noindex" : "index" };
}
