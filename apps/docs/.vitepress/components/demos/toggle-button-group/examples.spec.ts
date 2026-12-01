import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { describe, expect, it } from "vitest";
import Attached from "./Attached.vue";
import AttachedZh from "./AttachedZh.vue";
import Basic from "./Basic.vue";
import BasicZh from "./BasicZh.vue";
import Controlled from "./Controlled.vue";
import ControlledZh from "./ControlledZh.vue";
import CustomStyles from "./CustomStyles.vue";
import CustomStylesZh from "./CustomStylesZh.vue";
import Disabled from "./Disabled.vue";
import DisabledZh from "./DisabledZh.vue";
import FullWidth from "./FullWidth.vue";
import FullWidthZh from "./FullWidthZh.vue";
import Orientation from "./Orientation.vue";
import OrientationZh from "./OrientationZh.vue";
import SelectionMode from "./SelectionMode.vue";
import SelectionModeZh from "./SelectionModeZh.vue";
import Sizes from "./Sizes.vue";
import SizesZh from "./SizesZh.vue";
import WithoutSeparator from "./WithoutSeparator.vue";
import WithoutSeparatorZh from "./WithoutSeparatorZh.vue";

const docsRoot = join(import.meta.dirname, "../../../../");
const boldPath = "M4.25 2.25A.75.75";
const alignLeftPath = "M2.75 2a.75.75 0 0 0 0 1.5h10.5";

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

describe("Toggle Button Group docs examples", () => {
  it("renders the official basic formatting group and preview controls", () => {
    const english = mount(Basic);
    const group = english.get("[data-slot='toggle-button-group']");
    expect(group.attributes("role")).toBe("toolbar");
    expect(group.classes()).toEqual(
      expect.arrayContaining(["toggle-button-group", "toggle-button-group--horizontal"]),
    );
    expect(english.findAll("[data-slot='toggle-button-group-separator']")).toHaveLength(3);
    expect(english.get("button[aria-label='Bold']").get("path").attributes("d")).toContain(boldPath);
    expect(english.findAll("button").every((button) => button.attributes("aria-pressed") === "false")).toBe(
      true,
    );

    const preview = mount(Basic, {
      props: { size: "sm", orientation: "vertical", isDetached: true, isDisabled: true },
    });
    const previewGroup = preview.get("[data-slot='toggle-button-group']");
    expect(previewGroup.classes()).toEqual(
      expect.arrayContaining([
        "toggle-button-group--vertical",
        "toggle-button-group--detached",
      ]),
    );
    expect(previewGroup.attributes("aria-orientation")).toBe("vertical");
    expect(preview.get("button").classes()).toContain("toggle-button--sm");
    expect(preview.get("button").attributes("disabled")).toBeDefined();

    const chinese = mount(BasicZh);
    expect(chinese.get("button[aria-label='粗体']").exists()).toBe(true);
    expect(chinese.findAll("[data-slot='toggle-button-group-separator']")).toHaveLength(3);
  });

  it("renders size, orientation, detached, and disabled captions", () => {
    expect(mount(Sizes).text()).toContain("Medium (default)");
    expect(mount(Sizes).get("[data-slot='toggle-button-group']").find(".toggle-button--sm").exists()).toBe(
      true,
    );
    expect(mount(SizesZh).text()).toContain("中（默认）");

    const orientation = mount(Orientation);
    expect(orientation.text()).toContain("Horizontal");
    expect(orientation.text()).toContain("Vertical");
    const groups = orientation.findAll("[data-slot='toggle-button-group']");
    expect(groups[0]!.classes()).toContain("toggle-button-group--horizontal");
    expect(groups[1]!.classes()).toContain("toggle-button-group--vertical");
    expect(mount(OrientationZh).text()).toContain("垂直");

    const attached = mount(Attached);
    expect(attached.text()).toContain("Attached (default)");
    expect(attached.text()).toContain("Detached");
    const attachedGroups = attached.findAll("[data-slot='toggle-button-group']");
    expect(attachedGroups[0]!.classes()).not.toContain("toggle-button-group--detached");
    expect(attachedGroups[0]!.findAll("[data-slot='toggle-button-group-separator']")).toHaveLength(3);
    expect(attachedGroups[1]!.classes()).toContain("toggle-button-group--detached");
    expect(attachedGroups[1]!.findAll("[data-slot='toggle-button-group-separator']")).toHaveLength(0);
    expect(mount(AttachedZh).text()).toContain("分离");

    const disabled = mount(Disabled);
    expect(disabled.text()).toContain("All buttons disabled");
    expect(disabled.text()).toContain("Individual button disabled");
    const disabledGroups = disabled.findAll("[data-slot='toggle-button-group']");
    expect(disabledGroups[0]!.findAll("button").every((button) => button.attributes("disabled") !== undefined)).toBe(
      true,
    );
    const individual = disabledGroups[1]!.findAll("button");
    expect(individual[0]!.attributes("disabled")).toBeUndefined();
    expect(individual[1]!.attributes("disabled")).toBeDefined();
    expect(individual[2]!.attributes("disabled")).toBeUndefined();
    expect(mount(DisabledZh).text()).toContain("单个按钮已禁用");
  });

  it("renders full-width, selection mode, and separator-free groups", () => {
    const full = mount(FullWidth);
    const groups = full.findAll("[data-slot='toggle-button-group']");
    expect(groups).toHaveLength(2);
    expect(groups[0]!.classes()).toContain("toggle-button-group--full-width");
    expect(groups[0]!.attributes("role")).toBe("toolbar");
    expect(groups[1]!.attributes("role")).toBe("radiogroup");
    expect(full.text()).toContain("Left");
    expect(groups[1]!.get("#left").attributes("role")).toBe("radio");
    expect(groups[1]!.get("#left").get("path").attributes("d")).toContain(alignLeftPath);
    expect(mount(FullWidthZh).text()).toContain("左对齐");

    const mode = mount(SelectionMode);
    expect(mode.text()).toContain("Single selection");
    expect(mode.text()).toContain("Multiple selection");
    const modeGroups = mode.findAll("[data-slot='toggle-button-group']");
    expect(modeGroups[0]!.get("#center").attributes("aria-checked")).toBe("true");
    expect(modeGroups[1]!.get("button[aria-label='Bold']").attributes("aria-pressed")).toBe("true");
    expect(modeGroups[1]!.get("button[aria-label='Underline']").attributes("aria-pressed")).toBe("true");
    expect(mount(SelectionModeZh).text()).toContain("多选");

    const plain = mount(WithoutSeparator);
    expect(plain.find("[data-slot='toggle-button-group-separator']").exists()).toBe(false);
    expect(plain.findAll("button")).toHaveLength(4);
    expect(mount(WithoutSeparatorZh).get("button[aria-label='删除线']").exists()).toBe(true);
  });

  it("updates the controlled selection label", async () => {
    const english = mount(Controlled);
    expect(english.get("p").text()).toContain("Selected:");
    expect(english.get("p").text()).toContain("bold");
    pointerClick(english.get("button[aria-label='Italic']").element);
    await nextTick();
    expect(english.get("p").text()).toContain("bold, italic");

    const chinese = mount(ControlledZh);
    expect(chinese.get("p").text()).toContain("已选：");
    expect(chinese.get("p").text()).toContain("bold");
  });

  it("renders the official custom style classes in both locales", () => {
    const english = mount(CustomStyles);
    expect(english.get("[data-slot='toggle-button-group']").attributes("aria-label")).toBe("Text formatting");
    expect(english.get("button").classes()).toEqual(
      expect.arrayContaining([
        "rounded-lg",
        "text-muted",
        "data-[selected=true]:bg-accent-soft",
        "data-[selected=true]:text-accent-soft-foreground",
      ]),
    );
    expect(mount(CustomStylesZh).get("[data-slot='toggle-button-group']").attributes("aria-label")).toBe(
      "文本格式",
    );
  });

  it("points both docs pages at the matching examples", () => {
    const english = readFileSync(join(docsRoot, "vue/components/toggle-button-group.md"), "utf8");
    const chinese = readFileSync(join(docsRoot, "zh/vue/components/toggle-button-group.md"), "utf8");
    for (const name of [
      "Sizes",
      "Orientation",
      "FullWidth",
      "Disabled",
      "WithoutSeparator",
      "Attached",
      "SelectionMode",
      "Controlled",
      "CustomStyles",
    ]) {
      expect(english).toContain(`<Demo name="toggle-button-group/${name}" />`);
      expect(chinese).toContain(`<Demo name="toggle-button-group/${name}Zh" />`);
    }
    expect(english).toContain('<Demo name="toggle-button-group/Basic" />');
    expect(chinese).toContain('<Demo name="toggle-button-group/BasicZh" />');
    expect(english).toContain("#### Base & Layout Classes [!toc]");
    expect(english).toContain("#### Modifier Classes [!toc]");
    expect(chinese).toContain("#### 基础与布局类 [!toc]");
    expect(chinese).toContain("#### 修饰符类 [!toc]");
  });
});
