import { describe, expect, it } from "vitest";
import { loadPageMarkdown } from "./page-markdown";

describe("page markdown", () => {
  it("loads the English and Chinese button pages for Copy page", async () => {
    const en = await loadPageMarkdown("/docs/vue/components/button");
    const zh = await loadPageMarkdown("/docs/zh/vue/components/button");
    expect(en).toContain("title: Button");
    expect(zh).toContain("Button 按钮");
  });
});