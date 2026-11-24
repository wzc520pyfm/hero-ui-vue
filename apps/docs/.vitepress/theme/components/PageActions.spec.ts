import { mount } from "@vue/test-utils";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { ref } from "vue";
import { describe, expect, it, vi } from "vitest";

vi.mock("vitepress", () => ({
  useRoute: () => ({ path: "/docs/vue/components/slider" }),
  useData: () => ({ lang: ref("en-US"), page: ref({ title: "Slider" }), localeIndex: ref("root") }),
  withBase: (path: string) => `/docs${path.startsWith("/") ? path : `/${path}`}`,
}));

import PageActions from "./PageActions.vue";

const cssPath = resolve(process.cwd(), "apps/docs/.vitepress/theme/style.css");
const css = () => readFileSync(cssPath, "utf8");

describe("PageActions copy prompt layout", () => {
  it("renders the copy prompt capsule with icon and label", () => {
    const wrapper = mount(PageActions);
    const button = wrapper.get(".page-actions__copy");
    expect(button.text()).toContain("Copy prompt");
    expect(button.find("svg").exists()).toBe(true);
  });

  it("opens a compact menu with the four expected entries", async () => {
    const wrapper = mount(PageActions);
    await wrapper.get(".page-actions__more").trigger("click");
    const items = wrapper.findAll(".page-actions__menu button, .page-actions__menu a");
    expect(items).toHaveLength(4);
    expect(wrapper.text()).toContain("Copy page");
    expect(wrapper.text()).toContain("View as Markdown");
    expect(wrapper.text()).toContain("Open in ChatGPT");
    expect(wrapper.text()).toContain("Open in Claude");
  });

  it("keeps the copy prompt capsule on one line in CSS", () => {
    const content = css();
    expect(content).toMatch(/\.page-actions__copy\s*\{[^}]*display:\s*inline-flex/s);
    expect(content).toMatch(/\.page-actions__copy\s*\{[^}]*align-items:\s*center/s);
    expect(content).toMatch(/\.page-actions__copy\s*\{[^}]*white-space:\s*nowrap/s);
  });

  it("keeps menu title/description spacing compact in CSS", () => {
    const content = css();
    expect(content).toMatch(
      /\.page-actions__menu button, \.page-actions__menu a, \.ask-ai__panel button, \.ask-ai__panel a \{[^}]*gap:\s*4px/s,
    );
  });
});