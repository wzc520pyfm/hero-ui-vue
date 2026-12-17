import { mount } from "@vue/test-utils";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ref } from "vue";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("vitepress", () => ({
  useRoute: () => ({ path: "/docs/vue/components/button" }),
  useData: () => ({ lang: ref("en-US"), page: ref({ title: "Button" }), localeIndex: ref("root") }),
  withBase: (path: string) => `/docs${path.startsWith("/") ? path : `/${path}`}`,
}));

import DocSidebar from "./DocSidebar.vue";

const css = readFileSync(resolve(process.cwd(), "apps/docs/.vitepress/theme/style.css"), "utf8");

describe("DocSidebar mobile drawer", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
    localStorage.clear();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  });

  it("puts language, GitHub, and theme in the drawer footer and offers a close button", () => {
    const wrapper = mount(DocSidebar, {
      props: { items: [], open: true, homeHref: "/docs/vue/" },
    });
    const footer = wrapper.get(".doc-sidebar__footer");
    const locale = footer.get("a[aria-label='中文']");
    expect(locale.text()).toBe("EN");
    expect(locale.attributes("href")).toBe("/docs/zh/vue/components/button");
    expect(footer.get("[data-theme-toggle]").exists()).toBe(true);
    expect(footer.get("a[aria-label='GitHub']").exists()).toBe(true);
    expect(wrapper.get("button[aria-label='Close']").exists()).toBe(true);
  });
});

describe("DocSidebar logo bypass", () => {
  it("renders the logo as an in-page target so the VitePress router does not intercept a plain click", () => {
    const wrapper = mount(DocSidebar, {
      props: { items: [], open: true, homeHref: "/" },
    });
    const logo = wrapper.get("a.doc-sidebar__logo");
    expect(logo.attributes("href")).toBe("/");
    expect(logo.attributes("target")).toBe("_self");
  });
});

describe("docs shell fidelity contract", () => {
  it("matches the measured official title, prose scale, code size, and end-side drawer", () => {
    expect(css).toMatch(/\.doc-page-head h1 \{[^}]*font-size:\s*30px;\s*line-height:\s*36px/s);
    expect(css).not.toMatch(/\.doc-page-head h1 \{[^}]*font-size:\s*36px/s);
    expect(css).toMatch(/@media \(min-width: 768px\) \{\s*\.vp-doc \{ font-size: 15px; \}/);
    expect(css).toMatch(/font-size:\s*1\.25em/);
    expect(css).toMatch(/font-size:\s*0\.85em/);
    expect(css).toMatch(/\.vp-doc pre code \{[^}]*font-size:\s*14px/s);
    expect(css).toMatch(/inset-inline-end:\s*0;/);
    expect(css).toMatch(/width:\s*85%;\s*max-width:\s*320px;/s);
    expect(css).toMatch(/html\[dir="rtl"\] \.doc-sidebar \{ transform: translateX\(-105%\)/);
  });
});