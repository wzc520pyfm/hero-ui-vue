import { mount } from "@vue/test-utils";
import { ref } from "vue";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("vitepress", () => ({
  useRoute: () => ({ path: "/docs/vue/components/button" }),
  useData: () => ({ lang: ref("en-US"), page: ref({ title: "Button" }), localeIndex: ref("root") }),
  withBase: (path: string) => `/docs${path.startsWith("/") ? path : `/${path}`}`,
}));

import DocHeader from "./DocHeader.vue";

describe("DocHeader mobile controls", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
    document.documentElement.removeAttribute("data-theme");
    localStorage.clear();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  });

  it("keeps search and ask AI on the mobile bar, and leaves locale and theme for the drawer", () => {
    const wrapper = mount(DocHeader, { props: { lang: "en-US", variant: "mobile" } });

    expect(wrapper.get("button[aria-label='Search']").exists()).toBe(true);
    expect(wrapper.get("button[aria-label='Ask AI']").exists()).toBe(true);
    expect(wrapper.get("button[aria-label='Menu']").exists()).toBe(true);
    expect(wrapper.find("a.docs-pill--label").exists()).toBe(false);
    expect(wrapper.find("[data-theme-toggle]").exists()).toBe(false);
  });

  it("keeps locale and theme on the desktop actions bar", async () => {
    const wrapper = mount(DocHeader, { props: { lang: "en-US", variant: "actions" } });
    const locale = wrapper.get("a[aria-label='中文']");
    expect(locale.text()).toBe("EN");
    expect(locale.attributes("href")).toBe("/docs/zh/vue/components/button");
    expect(locale.attributes("aria-label")).toBe("中文");
    const theme = wrapper.get("[data-theme-toggle]");
    expect(theme.attributes("aria-label")).toContain("Dark");
    await theme.trigger("click");
    expect(document.documentElement.getAttribute("data-color-mode")).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    await theme.trigger("click");
    expect(document.documentElement.getAttribute("data-color-mode")).toBe("system");
    await theme.trigger("click");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });
});
