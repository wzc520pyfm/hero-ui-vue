import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import CustomVariants from "./CustomVariants.vue";
import Disabled from "./Disabled.vue";
import DisabledZh from "./DisabledZh.vue";
import FullWidth from "./FullWidth.vue";
import FullWidthZh from "./FullWidthZh.vue";
import IconOnly from "./IconOnly.vue";
import LoadingZh from "./LoadingZh.vue";
import Social from "./Social.vue";
import WithIcons from "./WithIcons.vue";

describe("Button docs examples", () => {
  it("renders every official disabled variant", () => {
    const wrapper = mount(Disabled);
    const buttons = wrapper.findAll("button");
    expect(buttons.map((button) => button.text())).toEqual([
      "Primary",
      "Secondary",
      "Tertiary",
      "Outline",
      "Ghost",
      "Danger",
    ]);
    expect(buttons[2].classes()).toContain("button--tertiary");
    expect(buttons[4].classes()).toContain("button--ghost");
    expect(buttons[5].classes()).toContain("button--danger");
    expect(mount(DisabledZh).findAll("button")).toHaveLength(6);
  });

  it("renders the official full-width stack, including the icon button", () => {
    const english = mount(FullWidth);
    expect(english.get("div").classes()).toContain("w-[400px]");
    const buttons = english.findAll("button");
    expect(buttons).toHaveLength(2);
    expect(buttons[0].text()).toBe("Primary Button");
    expect(buttons[1].text()).toContain("With Icon");
    expect(buttons[1].find("svg").exists()).toBe(true);
    expect(buttons.every((button) => button.classes().includes("button--full-width"))).toBe(true);

    const chinese = mount(FullWidthZh);
    expect(chinese.findAll("button").map((button) => button.text())).toEqual([
      "主要按钮",
      "带图标",
    ]);
  });

  it("uses the official custom-variant shadow, radius, and medium size", () => {
    const button = mount(CustomVariants).get("button");
    expect(button.classes()).toEqual(expect.arrayContaining([
      "text-shadow-lg",
      "rounded-full",
      "h-11",
      "px-6",
      "shadow-md",
    ]));
  });

  it("uses Gravity UI and Iconify marks from the official examples", () => {
    const withIcons = mount(WithIcons);
    expect(withIcons.get("svg").attributes("viewBox")).toBe("0 0 16 16");
    expect(withIcons.get("path").attributes("d")).toContain("M9.208");

    const iconOnly = mount(IconOnly);
    expect(iconOnly.findAll("button")).toHaveLength(3);
    expect(iconOnly.findAll("button").every((button) => button.classes().includes("button--icon-only"))).toBe(true);

    const social = mount(Social);
    const views = social.findAll("svg").map((icon) => icon.attributes("viewBox"));
    expect(views).toEqual(["0 0 128 128", "0 0 24 24", "0 0 512 512"]);
    expect(social.get("div").attributes("style")).toContain("max-width: 20rem");
  });

  it("uses the official Chinese loading label", () => {
    expect(mount(LoadingZh).get("button").text()).toContain("上传中…");
  });
});
