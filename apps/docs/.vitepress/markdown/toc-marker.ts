/**
 * Official MDX marks some headings with `[!toc]`. Fumadocs strips that marker
 * and keeps those headings out of the table of contents. Other h4s stay in it.
 */
export interface TocToken {
  type: string;
  tag?: string;
  content?: string;
  children?: TocToken[];
  attrSet?: (name: string, value: string) => void;
}

const MARKER = /\s*\[!toc\]/g;

export function stripTocMarkers(tokens: TocToken[]): void {
  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (token?.type !== "heading_open") continue;
    const inline = tokens[i + 1];
    if (!inline || inline.type !== "inline" || !inline.children) continue;
    let marked = false;
    for (const child of inline.children) {
      if (child.type === "text" && child.content?.includes("[!toc]")) {
        child.content = child.content.replace(MARKER, "");
        marked = true;
      }
    }
    if (inline.content?.includes("[!toc]")) {
      inline.content = inline.content.replace(MARKER, "");
      marked = true;
    }
    if (marked) token.attrSet?.("data-toc-exclude", "true");
  }
}

export function tocMarkerPlugin(md: { core: { ruler: { before: (before: string, name: string, fn: (state: { tokens: TocToken[] }) => void) => void; push: (name: string, fn: (state: { tokens: TocToken[] }) => void) => void } } }): void {
  const rule = (state: { tokens: TocToken[] }) => {
    stripTocMarkers(state.tokens);
  };
  try {
    md.core.ruler.before("anchor", "strip-toc-marker", rule);
  } catch {
    md.core.ruler.push("strip-toc-marker", rule);
  }
}
