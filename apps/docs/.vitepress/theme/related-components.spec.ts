import { mount } from "@vue/test-utils";
import { ref } from "vue";
import { describe, expect, it, vi } from "vitest";
import { relatedTiles } from "./related-components";

vi.mock("vitepress", () => ({
  useData: () => ({ lang: ref("en-US") }),
  withBase: (path: string) => `/docs${path.startsWith("/") ? path : `/${path}`}`,
}));

import RelatedComponents from "./components/RelatedComponents.vue";

describe("related component tiles", () => {
  it("matches the live TextArea set: three free pages, then Pro cards", () => {
    const tiles = relatedTiles("text-area", "en");
    expect(tiles.map((tile) => tile.title)).toEqual([
      "TextField",
      "Input",
      "Label",
      "RichTextEditor",
      "PromptInput",
    ]);
    expect(tiles[0]).toMatchObject({
      external: false,
      href: "/vue/components/text-field",
      light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/related-components/light-textfield.png",
    });
    expect(tiles[3]).toMatchObject({
      external: true,
      pro: true,
      status: "updated",
      href: "https://heroui.pro/docs/react/components/rich-text-editor?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components",
    });
    expect(tiles[4].status).toBe("new");
  });

  it("uses the official Chinese page title and a Chinese docs path", () => {
    const tiles = relatedTiles("textarea", "zh");
    expect(tiles[0]).toMatchObject({
      href: "/zh/vue/components/text-field",
      title: "TextField 文本输入框",
    });
  });

  it("keeps Button's official free set even though the English page had no list", () => {
    expect(relatedTiles("button", "en").map((tile) => tile.title)).toEqual([
      "Popover",
      "Tooltip",
      "Form",
      "EmojiReactionButton",
      "PressableFeedback",
      "ActionBar",
    ]);
  });

  it("renders screenshot tiles instead of a text list", () => {
    const wrapper = mount(RelatedComponents, { props: { component: "text-area" } });
    const links = wrapper.findAll("a");
    expect(links).toHaveLength(5);
    expect(links[0].attributes("href")).toBe("/docs/vue/components/text-field");
    expect(links[0].find("img").attributes("src")).toContain("light-textfield.png");
    expect(links[3].attributes("href")).toContain("https://heroui.pro/docs/react/components/rich-text-editor");
    expect(links[3].attributes("target")).toBe("_blank");
    expect(links[3].text()).toContain("PRO");
    expect(links[3].text()).toContain("Updated");
    expect(wrapper.text()).not.toContain("Related Components");
  });
});
