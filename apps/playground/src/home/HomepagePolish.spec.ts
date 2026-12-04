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

  it("keeps four product cards side-by-side with an expanded and a collapsed scene layer each", () => {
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
    // The list is a horizontal flex row and must not be re-stacked into a column.
    expect(css).toMatch(/\.m-products-list\s*\{[^}]*display:\s*flex/);
    expect(css).not.toMatch(/\.m-products-list[^{}]*\{[^}]*flex-direction:\s*column/g);
    // At lg (and tablet) the active card expands to 55.5% basis while the rest share the row.
    expect(css).toContain("flex: 0 0 55.5%");
  });

  it("gives collapsed cards a side gradient mask", () => {
    const css = readCss();
    expect(css).toContain("mask-image: linear-gradient(90deg, #000 62%, transparent 96%)");
    expect(css).toContain("-webkit-mask-image: linear-gradient(90deg, #000 62%, transparent 96%)");
  });

  it("fills the progress bar with an accent-to-transparent color gradient", () => {
    const css = readCss();
    expect(css).toContain("linear-gradient(92.5deg, var(--accent) 20%, transparent 99%)");
    expect(css).toContain("@keyframes progress-cycle-fill");
    expect(css).toContain("--cycle-duration");
    // Pause on hover/focus is wired through the running flag.
    expect(css).toContain("animation-play-state");
  });

  it("renders the official theme toolbar and copy prompt caption", () => {
    const wrapper = mount(HomePage);
    const html = wrapper.html();
    const text = wrapper.text();

    expect(html).toContain('aria-label="Theme"');
    expect(html).toContain('aria-label="Accent"');
    expect(html).toContain('aria-label="Base"');
    expect(html).toContain("Accent");
    expect(html).toContain("Base");
    expect(html).toContain("Inter");
    expect(text).toContain("Copy prompt");
    expect(text).toContain("Paste into Cursor, Claude Code, or Codex to set up HeroUI in your project.");

    const sliders = wrapper.findAll('input[type="range"]');
    expect(sliders.length).toBeGreaterThanOrEqual(2);
  });
});
