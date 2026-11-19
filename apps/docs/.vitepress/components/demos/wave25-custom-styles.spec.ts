import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import ButtonStyles from "./button/CustomStyles.vue";
import ButtonStylesZh from "./button/CustomStylesZh.vue";
import ChipStyles from "./chip/CustomStyles.vue";
import ChipStylesZh from "./chip/CustomStylesZh.vue";
import KbdStyles from "./kbd/CustomStyles.vue";
import LinkStyles from "./link/CustomStyles.vue";
import LinkStylesZh from "./link/CustomStylesZh.vue";
import TypographyStyles from "./typography/CustomStyles.vue";
import TypographyStylesZh from "./typography/CustomStylesZh.vue";
import CloseStyles from "./close-button/CustomStyles.vue";
import CloseStylesZh from "./close-button/CustomStylesZh.vue";
import SeparatorStyles from "./separator/CustomStyles.vue";
import SeparatorStylesZh from "./separator/CustomStylesZh.vue";
import SkeletonStyles from "./skeleton/CustomStyles.vue";
import SpinnerStyles from "./spinner/CustomStyles.vue";
import SurfaceStyles from "./surface/CustomStyles.vue";
import SurfaceStylesZh from "./surface/CustomStylesZh.vue";
import TextAreaStyles from "./textarea/CustomStyles.vue";
import TextAreaStylesZh from "./textarea/CustomStylesZh.vue";
import ToggleStyles from "./toggle-button/CustomStyles.vue";
import ToggleStylesZh from "./toggle-button/CustomStylesZh.vue";

const docsRoot = join(import.meta.dirname, "../../../");

function markdownFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) out.push(...markdownFiles(path));
    else if (entry.endsWith(".md")) out.push(path);
  }
  return out;
}

describe("wave 25 custom-style demos", () => {
  it("renders the official Button, Chip, Kbd, and Link examples", () => {
    const button = mount(ButtonStyles);
    expect(button.text()).toContain("Upgrade");
    expect(button.get("button").classes()).toContain("gradient-border");
    expect(button.get("button").attributes("style")).toContain("box-shadow");
    expect(mount(ButtonStylesZh).text()).toContain("升级");

    expect(mount(ChipStyles).text()).toContain("In review");
    expect(mount(ChipStylesZh).text()).toContain("审核中");

    const kbd = mount(KbdStyles);
    expect(kbd.text()).toContain("K");
    expect(kbd.text()).toContain("P");
    expect(kbd.get("[data-slot='kbd']").classes()).toContain("bg-accent-soft");

    expect(mount(LinkStyles).text()).toContain("Call to action");
    expect(mount(LinkStylesZh).text()).toContain("立即行动");
  });

  it("renders the official typography, close, separator, skeleton, spinner, surface, textarea, and toggle examples", () => {
    expect(mount(TypographyStyles).text()).toContain("Faster search results");
    expect(mount(TypographyStylesZh).text()).toContain("更快的搜索结果");

    expect(mount(CloseStyles).get("button").attributes("aria-label")).toBe("Close");
    expect(mount(CloseStylesZh).get("button").attributes("aria-label")).toBe("关闭");
    expect(mount(CloseStyles).get("button").classes()).toContain("rounded-full");

    expect(mount(SeparatorStyles).text()).toContain("Account settings");
    expect(mount(SeparatorStylesZh).text()).toContain("账户设置");

    const skeleton = mount(SkeletonStyles);
    expect(skeleton.findAll("[data-slot='skeleton']").length).toBe(4);
    expect(skeleton.html()).toContain("animate-shine");

    const spinner = mount(SpinnerStyles);
    expect(spinner.findAll("[data-slot='spinner']").map((node) => node.classes().join(" ")).join(" ")).toMatch(/spinner--sm/);
    expect(spinner.html()).toContain("spinner--lg");

    expect(mount(SurfaceStyles).text()).toContain("Billing overview");
    expect(mount(SurfaceStylesZh).text()).toContain("账单概览");

    const notes = mount(TextAreaStyles);
    expect(notes.get("textarea").attributes("aria-label")).toBe("Notes");
    expect(notes.get("textarea").attributes("placeholder")).toBe("Add a note...");
    expect(notes.get("textarea").classes()).toContain("rounded-xl");

    const notesZh = mount(TextAreaStylesZh);
    expect(notesZh.get("textarea").attributes("aria-label")).toBe("备注");
    expect(notesZh.get("textarea").attributes("placeholder")).toBe("添加备注…");
    expect(notesZh.get("textarea").classes()).toContain("rounded-xl");

    expect(mount(ToggleStyles).text()).toContain("Save article");
    expect(mount(ToggleStylesZh).text()).toContain("收藏文章");
  });

  it("keeps in-repo component links on Vue paths", () => {
    const offenders: string[] = [];
    for (const file of markdownFiles(docsRoot)) {
      const text = readFileSync(file, "utf8");
      const internal = text.match(/\((\/docs\/react\/[^)]*)\)/g);
      if (internal) offenders.push(`${file}: ${internal.join(", ")}`);
    }
    expect(offenders).toEqual([]);
  });
});
