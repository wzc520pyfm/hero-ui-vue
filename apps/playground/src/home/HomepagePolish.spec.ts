import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { mount } from "@vue/test-utils";
import HomePage from "./HomePage.vue";

const repoRoot = process.cwd();
const cssPath = resolve(repoRoot, "apps/playground/src/home/home.css");

function readCss(): string {
  return readFileSync(cssPath, "utf8");
}

describe("homepage visual polish (t128u)", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  });

  it("keeps four product cards with expanded and collapsed layers, following official breakpoints", () => {
    const wrapper = mount(HomePage);
    const list = wrapper.find(".m-products-list");
    expect(list.exists()).toBe(true);

    const cards = list.findAll(".m-product");
    expect(cards).toHaveLength(4);
    for (const card of cards) {
      expect(card.find(".m-product-expanded").exists()).toBe(true);
      expect(card.find(".m-product-collapsed").exists()).toBe(true);
      expect(card.find(".m-product-collapsed-mask").exists()).toBe(true);
    }

    const css = readCss();
    expect(css).toMatch(/\.m-products-list\s*\{[^}]*display:\s*flex/);
    // Official: column from 640px (sm:flex-col sm:gap-10); row + 55.5% only at 1024px (lg).
    expect(css).toMatch(
      /@media \(min-width: 640px\) and \(max-width: 1023px\) \{[\s\S]*?\.m-products-list \{ flex-direction: column; gap: 2\.5rem; \}/,
    );
    expect(css).toMatch(
      /@media \(min-width: 1024px\) \{[\s\S]*?\.m-product\[data-active="true"\] \{ flex: 0 0 55\.5%; \}/,
    );
    expect(css).not.toContain("@media (min-width: 640px) {\n  .m-product { flex: 1 1 0; }\n  .m-product[data-active=\"true\"] { flex: 0 0 55.5%; }\n}");
  });

  it("gives collapsed cards a side gradient mask", () => {
    const css = readCss();
    expect(css).toContain("mask-image: linear-gradient(90deg, #000 62%, transparent 96%)");
    expect(css).toContain("-webkit-mask-image: linear-gradient(90deg, #000 62%, transparent 96%)");
  });

  it("fills the progress bar with a per-product accent gradient", () => {
    const wrapper = mount(HomePage);
    const cards = wrapper.findAll(".m-product");
    expect(cards[2]?.classes()).toContain("agents-scope");
    expect(cards[3]?.classes()).toContain("herospace-scope");
    expect(cards[0]?.classes()).not.toContain("agents-scope");
    expect(cards[1]?.classes()).not.toContain("herospace-scope");

    const css = readCss();
    expect(css).toContain("linear-gradient(92.5deg, var(--accent) 20%, transparent 99%)");
    expect(css).toContain(".agents-scope { --accent: #7828c8; }");
    expect(css).toContain(".herospace-scope { --accent: #6466e9; }");
    expect(css).toContain(".dark .agents-scope { --accent: #bb87fb; }");
    expect(css).toContain("@keyframes progress-cycle-fill");
    expect(css).toContain("--cycle-duration");
    expect(css).toContain("animation-play-state");
  });

  it("renders official ColorSlider theme dock defaults and the Copy prompt caption", () => {
    const wrapper = mount(HomePage);
    const html = wrapper.html();
    const text = wrapper.text();

    expect(html).toContain('aria-label="Theme"');
    expect(html).toContain('aria-label="Accent"');
    expect(html).toContain('aria-label="Base"');
    expect(html).toContain('data-slot="color-slider"');
    expect(html).toContain('data-slot="color-slider-thumb"');
    expect(html).toContain("oklch(0.6204 0.195");
    expect(html).toContain("Accent");
    expect(html).toContain("Base");
    expect(html).toContain("Inter");
    expect(text).toContain("Copy prompt");
    expect(text).toContain("Paste into Cursor, Claude Code, or Codex to set up HeroUI in your project.");

    const sliders = wrapper.findAll('input[type="range"]');
    expect(sliders.length).toBeGreaterThanOrEqual(2);
    const accent = sliders.find((input) => input.attributes("aria-label") === "Accent");
    const base = sliders.find((input) => input.attributes("aria-label") === "Base");
    expect(accent?.element).toBeTruthy();
    expect((accent?.element as HTMLInputElement).value).toBe("253.83");
    expect((base?.element as HTMLInputElement).value).toBe("0");

    const builder = wrapper.find('a[aria-label="Open in theme builder"]');
    const href = builder.attributes("href") ?? "";
    expect(href).toContain("base=0");
    expect(href).toContain("chroma=0.195");
    expect(href).toContain("hue=253.83");
    expect(href).toContain("lightness=0.6204");
  });
});
