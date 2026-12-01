import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mount } from "@vue/test-utils";
import { defineComponent, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import Basic from "./Basic.vue";
import BasicZh from "./BasicZh.vue";
import Controlled from "./Controlled.vue";
import ControlledZh from "./ControlledZh.vue";
import CustomStyles from "./CustomStyles.vue";
import CustomStylesZh from "./CustomStylesZh.vue";
import Disabled from "./Disabled.vue";
import DisabledZh from "./DisabledZh.vue";
import IconOnly from "./IconOnly.vue";
import IconOnlyZh from "./IconOnlyZh.vue";
import Sizes from "./Sizes.vue";
import SizesZh from "./SizesZh.vue";
import Variants from "./Variants.vue";
import VariantsZh from "./VariantsZh.vue";

const docsRoot = join(import.meta.dirname, "../../../../");
const heartPath = "M1.633 2.796";
const heartFillPath = "M4.76 1.5";
const bookmarkPath = "m8 9.524";
const customClasses = [
  "gap-2",
  "rounded-full",
  "border",
  "border-border/80",
  "bg-surface",
  "px-4",
  "text-foreground",
  "shadow-sm",
  "data-[selected=true]:border-accent/30",
  "data-[selected=true]:bg-accent-soft",
  "data-[selected=true]:text-accent-soft-foreground",
  "[&_svg]:text-muted",
  "data-[selected=true]:[&_svg]:text-accent",
];

function pointerClick(el: Element) {
  el.dispatchEvent(
    new PointerEvent("pointerdown", {
      bubbles: true,
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
      clientX: 8,
      clientY: 8,
    }),
  );
  el.dispatchEvent(
    new PointerEvent("pointerup", {
      bubbles: true,
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
      clientX: 8,
      clientY: 8,
    }),
  );
}

describe("Toggle Button docs examples", () => {
  it("renders the official basic example and forwards preview controls", () => {
    const english = mount(Basic);
    const button = english.get("button");
    expect(button.text()).toBe("Like");
    expect(button.attributes("data-slot")).toBe("toggle-button");
    expect(button.classes()).toEqual(
      expect.arrayContaining(["toggle-button", "toggle-button--default", "toggle-button--md"]),
    );
    expect(button.get("path").attributes("d")).toContain(heartPath);
    expect(button.element.childNodes).toHaveLength(2);

    const preview = mount(Basic, { props: { variant: "ghost", size: "sm", isDisabled: true } });
    const previewButton = preview.get("button");
    expect(previewButton.classes()).toEqual(
      expect.arrayContaining(["toggle-button--ghost", "toggle-button--sm"]),
    );
    expect(previewButton.attributes("disabled")).toBeDefined();
    expect(previewButton.attributes("data-disabled")).toBe("true");

    const chinese = mount(BasicZh).get("button");
    expect(chinese.text()).toBe("点赞");
    expect(chinese.get("path").attributes("d")).toContain(heartPath);
  });

  it("restores the basic example when preview controls reset", async () => {
    const Host = defineComponent({
      components: { Basic },
      setup() {
        const extra = ref<Record<string, unknown>>({ variant: "ghost", size: "lg", isDisabled: true });
        return { extra };
      },
      template: "<Basic v-bind=\"extra\" />",
    });
    const wrapper = mount(Host);
    const button = wrapper.get("button");
    expect(button.classes()).toEqual(
      expect.arrayContaining(["toggle-button--ghost", "toggle-button--lg"]),
    );
    expect(button.attributes("disabled")).toBeDefined();

    (wrapper.vm as { extra: Record<string, unknown> }).extra = {};
    await nextTick();
    expect(button.classes()).toContain("toggle-button--default");
    expect(button.classes()).toContain("toggle-button--md");
    expect(button.classes()).not.toContain("toggle-button--ghost");
    expect(button.classes()).not.toContain("toggle-button--lg");
    expect(button.attributes("disabled")).toBeUndefined();
    expect(button.attributes("data-disabled")).toBeUndefined();
  });

  it("renders the official default and ghost variants", () => {
    const english = mount(Variants);
    expect(english.get("div").classes()).toEqual(["flex", "items-center", "gap-3"]);
    const buttons = english.findAll("button");
    expect(buttons.map((button) => button.text())).toEqual(["Default", "Ghost"]);
    expect(buttons[0].classes()).toContain("toggle-button--default");
    expect(buttons[1].classes()).toContain("toggle-button--ghost");
    expect(buttons.every((button) => button.get("path").attributes("d")?.includes(heartPath))).toBe(true);

    const chinese = mount(VariantsZh);
    expect(chinese.findAll("button").map((button) => button.text())).toEqual(["默认", "幽灵"]);
    expect(chinese.findAll("button")[1].classes()).toContain("toggle-button--ghost");
  });

  it("renders the official icon-only pair", () => {
    const english = mount(IconOnly);
    const buttons = english.findAll("button");
    expect(buttons).toHaveLength(2);
    expect(buttons.map((button) => button.attributes("aria-label"))).toEqual(["Like", "Bookmark"]);
    expect(buttons.every((button) => button.classes().includes("toggle-button--icon-only"))).toBe(true);
    expect(buttons[0].classes()).toContain("toggle-button--default");
    expect(buttons[1].classes()).toContain("toggle-button--ghost");
    expect(buttons[0].get("path").attributes("d")).toContain(heartPath);
    expect(buttons[1].get("path").attributes("d")).toContain(bookmarkPath);

    const chinese = mount(IconOnlyZh).findAll("button");
    expect(chinese.map((button) => button.attributes("aria-label"))).toEqual(["点赞", "收藏"]);
    expect(chinese[1].classes()).toContain("toggle-button--ghost");
  });

  it("renders the official text and icon-only sizes", () => {
    const english = mount(Sizes);
    expect(english.get("div").classes()).toEqual(["flex", "flex-col", "gap-6"]);
    const rows = english.findAll("div.flex.items-center");
    expect(rows).toHaveLength(2);
    const textButtons = rows[0].findAll("button");
    expect(textButtons.map((button) => button.text())).toEqual(["Small", "Medium", "Large"]);
    expect(textButtons.map((button) => button.classes().find((name) => name.startsWith("toggle-button--") && name !== "toggle-button--default"))).toEqual([
      "toggle-button--sm",
      "toggle-button--md",
      "toggle-button--lg",
    ]);
    const iconButtons = rows[1].findAll("button");
    expect(iconButtons.map((button) => button.attributes("aria-label"))).toEqual(["Like", "Like", "Like"]);
    expect(iconButtons.every((button) => button.classes().includes("toggle-button--icon-only"))).toBe(true);

    const chinese = mount(SizesZh);
    const chineseRows = chinese.findAll("div.flex.items-center");
    expect(chineseRows[0].findAll("button").map((button) => button.text())).toEqual(["小", "中", "大"]);
    expect(chineseRows[1].findAll("button").map((button) => button.attributes("aria-label"))).toEqual([
      "点赞",
      "点赞",
      "点赞",
    ]);
  });

  it("renders the official disabled pair", () => {
    const english = mount(Disabled);
    const buttons = english.findAll("button");
    expect(buttons).toHaveLength(2);
    expect(buttons.map((button) => button.text())).toEqual(["Like", "Like"]);
    expect(buttons.every((button) => button.attributes("disabled") !== undefined)).toBe(true);
    expect(buttons[0].attributes("data-selected")).toBeUndefined();
    expect(buttons[0].get("path").attributes("d")).toContain(heartPath);
    expect(buttons[1].attributes("data-selected")).toBe("true");
    expect(buttons[1].attributes("aria-pressed")).toBe("true");
    expect(buttons[1].get("path").attributes("d")).toContain(heartFillPath);

    const chinese = mount(DisabledZh).findAll("button");
    expect(chinese.map((button) => button.text())).toEqual(["点赞", "点赞"]);
    expect(chinese[1].attributes("data-selected")).toBe("true");
  });

  it("switches the official controlled label and icon from the scoped slot", async () => {
    const english = mount(Controlled);
    const button = english.get("button");
    expect(english.get("p").text()).toBe("Status: Not selected");
    expect(english.get("p").classes()).toEqual(["text-sm", "text-muted"]);
    expect(button.text()).toBe("Like");
    expect(button.get("path").attributes("d")).toContain(heartPath);

    pointerClick(button.element);
    await nextTick();
    expect(button.attributes("data-selected")).toBe("true");
    expect(button.text()).toBe("Liked");
    expect(button.get("path").attributes("d")).toContain(heartFillPath);
    expect(english.get("p").text()).toBe("Status: Selected");

    pointerClick(button.element);
    await nextTick();
    expect(button.text()).toBe("Like");
    expect(english.get("p").text()).toBe("Status: Not selected");

    const chinese = mount(ControlledZh);
    expect(chinese.get("button").text()).toBe("点赞");
    expect(chinese.get("p").text()).toBe("状态：未选");
    pointerClick(chinese.get("button").element);
    await nextTick();
    expect(chinese.get("button").text()).toBe("已点赞");
    expect(chinese.get("p").text()).toBe("状态：已选");
  });

  it("renders the official custom style classes in both locales", () => {
    const english = mount(CustomStyles).get("button");
    expect(english.text()).toBe("Save article");
    expect(english.classes()).toEqual(expect.arrayContaining(["toggle-button", ...customClasses]));
    expect(english.get("path").attributes("d")).toContain(heartPath);

    const chinese = mount(CustomStylesZh).get("button");
    expect(chinese.text()).toBe("收藏文章");
    expect(chinese.classes()).toEqual(expect.arrayContaining(customClasses));
  });

  it("points both docs pages at the matching examples", () => {
    const english = readFileSync(join(docsRoot, "vue/components/toggle-button.md"), "utf8");
    const chinese = readFileSync(join(docsRoot, "zh/vue/components/toggle-button.md"), "utf8");
    for (const name of ["Variants", "IconOnly", "Sizes", "Disabled", "Controlled", "CustomStyles"]) {
      expect(english).toContain(`<Demo name="toggle-button/${name}" />`);
      expect(chinese).toContain(`<Demo name="toggle-button/${name}Zh" />`);
    }
    expect(english).toContain('<Demo name="toggle-button/Basic" />');
    expect(chinese).toContain('<Demo name="toggle-button/BasicZh" />');
    expect(english).toContain("#### Base & Size Classes [!toc]");
    expect(english).toContain("#### Variant Classes [!toc]");
    expect(english).toContain("#### Modifier Classes [!toc]");
    expect(chinese).toContain("#### 基础与尺寸类 [!toc]");
    expect(chinese).toContain("#### 变体类 [!toc]");
    expect(chinese).toContain("#### 修饰符类 [!toc]");
  });
});
