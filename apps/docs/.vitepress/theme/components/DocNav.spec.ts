import { mount } from "@vue/test-utils";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ref } from "vue";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockUseRoute, mockUseData } = vi.hoisted(() => ({
  mockUseRoute: vi.fn(() => ({ path: "/docs/vue/getting-started/colors" })),
  mockUseData: vi.fn(),
}));

vi.mock("vitepress", () => ({
  useRoute: mockUseRoute,
  useData: mockUseData,
  withBase: (path: string) => `/docs${path.startsWith("/") ? path : `/${path}`}`,
}));

import DocFooter from "./DocFooter.vue";
import DocPageNav from "./DocPageNav.vue";

const sidebar = [
  {
    text: "Getting Started",
    items: [
      {
        text: "Overview",
        items: [
          { text: "Introduction", link: "/vue/" },
          { text: "Quick Start", link: "/vue/getting-started/quick-start" },
        ],
      },
      {
        text: "Handbook",
        items: [
          { text: "Colors", link: "/vue/getting-started/colors" },
          { text: "Theming", link: "/vue/getting-started/theming" },
        ],
      },
    ],
  },
  {
    text: "Buttons",
    items: [
      { text: "Button", link: "/vue/components/button" },
      { text: "ButtonGroup", link: "/vue/components/button-group" },
    ],
  },
];

function setRoute(path: string, lang = "en-US", list = sidebar) {
  mockUseRoute.mockReturnValue({ path });
  mockUseData.mockReturnValue({
    lang: ref(lang),
    theme: ref({ sidebar: list, docFooter: lang.startsWith("zh") ? { prev: "上一页", next: "下一页" } : undefined }),
  });
}

describe("DocFooter cross-section page navigation", () => {
  beforeEach(() => setRoute("/docs/vue/getting-started/theming"));

  it("links across sections and shows the destination section only when it changes", () => {
    const wrapper = mount(DocFooter);
    const prev = wrapper.get("a[rel='prev']");
    const next = wrapper.get("a[rel='next']");

    expect(prev.attributes("href")).toBe("/docs/vue/getting-started/colors");
    expect(prev.attributes("aria-label")).toBe("Previous: Colors");
    expect(prev.find(".doc-footer__section").exists()).toBe(false);

    expect(next.attributes("href")).toBe("/docs/vue/components/button");
    expect(next.attributes("aria-label")).toBe("Next: Buttons: Button");
    expect(next.get(".doc-footer__section").text()).toBe("Buttons:");
    expect(next.get(".doc-footer__name").text()).toBe("Button");
  });

  it("names nested sidebar groups when crossing into them", () => {
    setRoute("/docs/vue/getting-started/quick-start");
    const wrapper = mount(DocFooter);
    const next = wrapper.get("a[rel='next']");
    expect(next.attributes("aria-label")).toBe("Next: Handbook: Colors");
    expect(next.get(".doc-footer__section").text()).toBe("Handbook:");
  });

  it("uses the Chinese labels and aria names", () => {
    setRoute("/docs/vue/components/button-group", "zh-CN", [
      {
        text: "按钮",
        items: [
          { text: "Button", link: "/vue/components/button" },
          { text: "ButtonGroup", link: "/vue/components/button-group" },
        ],
      },
      {
        text: "数据展示",
        items: [{ text: "Badge", link: "/vue/components/badge" }],
      },
    ]);
    const wrapper = mount(DocFooter);
    expect(wrapper.attributes("aria-label")).toBe("页面导航");
    expect(wrapper.get("a[rel='next']").attributes("aria-label")).toBe("下一页: 数据展示: Badge");
  });

  it("renders the section prefix faded and lets it yield first when truncating", () => {
    const css = readFileSync(resolve(process.cwd(), "apps/docs/.vitepress/theme/style.css"), "utf8");
    expect(css).toMatch(/\.doc-footer__section\s*\{[^}]*color:\s*var\(--docs-fg-muted\)/s);
    expect(css).toMatch(/\.doc-footer__section\s*\{[^}]*flex-shrink:\s*10000/s);
    expect(css).toMatch(/\.doc-footer__name\s*\{[^}]*text-overflow:\s*ellipsis/s);
  });
});

describe("DocPageNav cross-section page navigation", () => {
  it("uses the same accessible names and cross-section links", () => {
    setRoute("/docs/vue/getting-started/theming");
    const wrapper = mount(DocPageNav);
    expect(wrapper.get("a[rel='prev']").attributes("aria-label")).toBe("Previous: Colors");
    expect(wrapper.get("a[rel='next']").attributes("aria-label")).toBe("Next: Buttons: Button");
    expect(wrapper.get("a[rel='next']").attributes("href")).toBe("/docs/vue/components/button");
  });
});

describe("sidebar flattening", () => {
  it("skips external links and duplicate pages", () => {
    setRoute("/docs/vue/getting-started/colors", "en-US", [
      {
        text: "Getting Started",
        items: [
          { text: "Colors", link: "/vue/getting-started/colors" },
          { text: "Duplicate", link: "/vue/getting-started/colors" },
          { text: "Roadmap", link: "https://example.com/roadmap" },
          { text: "Theming", link: "/vue/getting-started/theming" },
        ],
      },
    ]);
    const wrapper = mount(DocFooter);
    const next = wrapper.get("a[rel='next']");
    expect(next.attributes("href")).toBe("/docs/vue/getting-started/theming");
    expect(next.attributes("aria-label")).toBe("Next: Theming");
  });
});
