import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

const customStyles = import.meta.glob("./**/CustomStyles*.vue", { eager: true }) as Record<
  string,
  { default: unknown }
>;
import CardStyles from "./card/CustomStyles.vue";
import CardStylesZh from "./card/CustomStylesZh.vue";
import ButtonGroupStyles from "./button-group/CustomStyles.vue";
import AlertStyles from "./alert/CustomStyles.vue";
import AvatarStylesZh from "./avatar/CustomStylesZh.vue";
import InputStylesZh from "./input/CustomStylesZh.vue";
import ScrollStyles from "./scroll-shadow/CustomStyles.vue";
import TextAreaStylesZh from "./textarea/CustomStylesZh.vue";

const docsRoot = join(import.meta.dirname, "../../../");

describe("wave 26 custom-style demos", () => {
  it("mounts every custom-style demo", () => {
    const failures: string[] = [];
    for (const [path, module] of Object.entries(customStyles)) {
      try {
        const wrapper = mount(module.default as never);
        expect(wrapper.html().length).toBeGreaterThan(0);
      } catch (error) {
        failures.push(`${path}: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    expect(failures).toEqual([]);
  });

  it("renders the official card, button group, alert, and scroll-shadow examples", () => {
    const card = mount(CardStyles);
    expect(card.text()).toContain("Upgrade to Pro");
    expect(card.text()).toContain("Unlimited projects and collaborators");
    expect(card.text()).toContain("Upgrade now");
    expect(mount(CardStylesZh).text()).toContain("升级到 Pro");
    expect(mount(CardStylesZh).text()).toContain("无限项目与协作者");

    const group = mount(ButtonGroupStyles);
    expect(group.text()).toContain("Merge pull request");
    expect(group.get("button[aria-label='Merge options']").exists()).toBe(true);
    const groupSource = readFileSync(join(import.meta.dirname, "button-group/CustomStyles.vue"), "utf8");
    expect(groupSource).toContain("Squash and merge");
    expect(groupSource).toContain("The 14 commits from this branch will be rebased");

    const alert = mount(AlertStyles);
    expect(alert.text()).toContain("Payment method expires soon");
    expect(alert.text()).toContain("Update billing");

    expect(mount(ScrollStyles).text()).toContain("Shipped dark mode tokens to production.");
  });

  it("keeps Chinese copy on the localized demos", () => {
    expect(mount(AvatarStylesZh).get("img").attributes("alt")).toBe("张三");
    const input = mount(InputStylesZh);
    expect(input.get("input").attributes("aria-label")).toBe("搜索项目");
    expect(input.get("input").attributes("placeholder")).toBe("搜索项目…");
    expect(mount(TextAreaStylesZh).get("textarea").attributes("aria-label")).toBe("备注");
    expect(mount(TextAreaStylesZh).get("textarea").attributes("placeholder")).toBe("添加备注…");
  });

  it("points Chinese component pages at localized custom-style demos", () => {
    const card = readFileSync(join(docsRoot, "zh/vue/components/card.md"), "utf8");
    const input = readFileSync(join(docsRoot, "zh/vue/components/input.md"), "utf8");
    const kbd = readFileSync(join(docsRoot, "zh/vue/components/kbd.md"), "utf8");
    const button = readFileSync(join(docsRoot, "vue/components/button.md"), "utf8");
    expect(card).toContain('<Demo name="card/CustomStylesZh" />');
    expect(input).toContain('<Demo name="input/CustomStylesZh" />');
    expect(kbd).toContain('<Demo name="kbd/CustomStyles" />');
    expect(button).toContain('<RelatedComponents component="button" />');
    expect(button).toContain("https://heroui.com/docs/react/components/button");
    expect(button).not.toMatch(/\]\(\/docs\/react\/components\//);
  });
});
