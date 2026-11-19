import { describe, expect, it } from "vitest";
import { stripTocMarkers, type TocToken } from "./toc-marker";

function text(content: string): TocToken {
  return { type: "text", content };
}

describe("official [!toc] heading marker", () => {
  it("strips the marker and excludes that heading from the TOC", () => {
    const heading: TocToken = { type: "heading_open", tag: "h4", attrSet: (name, value) => attrs.push([name, value]) };
    const attrs: string[][] = [];
    const label = text("Base Classes [!toc]");
    const inline: TocToken = { type: "inline", content: "Base Classes [!toc]", children: [label] };
    const tokens: TocToken[] = [heading, inline];
    stripTocMarkers(tokens);
    expect(label.content).toBe("Base Classes");
    expect(inline.content).toBe("Base Classes");
    expect(attrs).toEqual([["data-toc-exclude", "true"]]);
  });

  it("leaves unmarked headings unchanged", () => {
    const label = text("Base Props");
    stripTocMarkers([{ type: "heading_open", tag: "h4" }, { type: "inline", children: [label] }]);
    expect(label.content).toBe("Base Props");
  });
});
