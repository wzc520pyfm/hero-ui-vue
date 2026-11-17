import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";

vi.mock("vitepress", () => ({
  useRoute: () => ({ path: "/docs/vue/components/button" }),
  withBase: (path: string) => `/docs${path.startsWith("/") ? path : `/${path}`}`,
}));

import DocHeader from "./DocHeader.vue";

describe("DocHeader mobile controls", () => {
  it("keeps locale and theme on the mobile bar when desktop actions are not shown", async () => {
    document.documentElement.classList.remove("dark");
    const wrapper = mount(DocHeader, { props: { lang: "en-US", variant: "mobile" } });

    const locale = wrapper.get("a.docs-pill--label");
    expect(locale.text()).toBe("EN");
    expect(locale.attributes("href")).toBe("/docs/zh/vue/components/button");
    expect(locale.attributes("aria-label")).toBe("中文");

    const theme = wrapper.get("button[aria-label='Toggle theme']");
    await theme.trigger("click");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    await theme.trigger("click");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });
});
