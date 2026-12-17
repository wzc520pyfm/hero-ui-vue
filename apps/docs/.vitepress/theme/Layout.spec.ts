import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { mount } from "@vue/test-utils";
import { ref } from "vue";
import { beforeEach, describe, expect, it, vi } from "vitest";

const { mockUseRoute, mockUseData } = vi.hoisted(() => ({
  mockUseRoute: vi.fn(() => ({ path: "/docs/vue/components/button" })),
  mockUseData: vi.fn(),
}));

vi.mock("vitepress", () => ({
  useRoute: mockUseRoute,
  useData: mockUseData,
  withBase: (path: string) => `/docs${path.startsWith("/") ? path : `/${path}`}`,
}));

import DocSidebar from "./components/DocSidebar.vue";

const layoutPath = resolve(process.cwd(), "apps/docs/.vitepress/theme/Layout.vue");
const layoutSource = readFileSync(layoutPath, "utf8");

function useRouteData(path: string, lang: string) {
  mockUseRoute.mockReturnValue({ path });
  mockUseData.mockReturnValue({
    lang: ref(lang),
    page: ref({ title: "Button" }),
    frontmatter: ref({}),
    theme: ref({}),
  });
}

describe("Layout home href (source contract)", () => {
  it("sets homeHref to the marketing homepage root, not a docs locale route", () => {
    expect(layoutSource).toContain('const homeHref = computed(() => "/");');
    expect(layoutSource).not.toMatch(/withBase\(isZh\.value \? "\/zh\/vue\/" : "\/vue\/"\)/);
    expect(layoutSource).not.toContain("withBase(isZh");
  });
});

describe("DocSidebar sidebar logo href", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
    localStorage.clear();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  });

  it("links the sidebar logo to the marketing homepage for English", () => {
    useRouteData("/docs/vue/components/button", "en-US");
    const wrapper = mount(DocSidebar, {
      props: { items: [], open: true, homeHref: "/" },
    });
    expect(wrapper.find("a.doc-sidebar__logo").attributes("href")).toBe("/");
  });

  it("links the sidebar logo to the marketing homepage for Chinese", () => {
    useRouteData("/docs/zh/vue/components/button", "zh-CN");
    const wrapper = mount(DocSidebar, {
      props: { items: [], open: true, homeHref: "/" },
    });
    expect(wrapper.find("a.doc-sidebar__logo").attributes("href")).toBe("/");
  });
});