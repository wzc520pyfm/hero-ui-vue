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

  it("keeps locale, ask AI, and theme on the mobile bar when desktop actions are not shown", async () => {
    const wrapper = mount(DocHeader, { props: { lang: "en-US", variant: "mobile" } });

    const locale = wrapper.get("a.docs-pill--label");
    expect(locale.text()).toBe("EN");
    expect(locale.attributes("href")).toBe("/docs/zh/vue/components/button");
    expect(locale.attributes("aria-label")).toBe("中文");
    expect(wrapper.get("button[aria-label='Ask AI']").exists()).toBe(true);

    const theme = wrapper.get("[data-theme-toggle]");
    expect(theme.attributes("aria-label")).toContain("Light");
    await theme.trigger("click");
    expect(document.documentElement.getAttribute("data-color-mode")).toBe("system");
    await theme.trigger("click");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    await theme.trigger("click");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });
});
