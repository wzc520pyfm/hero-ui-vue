import { readFileSync } from "node:fs";
import { join } from "node:path";
import { flushPromises, mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { describe, expect, it } from "vitest";
import Basic from "./Basic.vue";
import CustomStyles from "./CustomStyles.vue";
import BasicZh from "./BasicZh.vue";
import Disabled from "./Disabled.vue";
import DisabledZh from "./DisabledZh.vue";
import FullWidth from "./FullWidth.vue";
import FullWidthZh from "./FullWidthZh.vue";
import Orientation from "./Orientation.vue";
import OrientationZh from "./OrientationZh.vue";
import Sizes from "./Sizes.vue";
import SizesZh from "./SizesZh.vue";
import Variants from "./Variants.vue";
import VariantsZh from "./VariantsZh.vue";
import WithIcons from "./WithIcons.vue";
import WithIconsZh from "./WithIconsZh.vue";
import WithoutSeparator from "./WithoutSeparator.vue";
import WithoutSeparatorZh from "./WithoutSeparatorZh.vue";

const docsRoot = join(import.meta.dirname, "../../../../");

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

describe("Button Group docs examples", () => {
  it("renders the official basic groups, icons, and chips", () => {
    const english = mount(Basic);
    expect(english.text()).toContain("Merge pull request");
    expect(english.text()).toContain("Fork");
    expect(english.text()).toContain("Scan to pay");
    expect(english.text()).toContain("2.4K");
    expect(english.text()).toContain("Previous");
    expect(english.text()).toContain("Photos");
    expect(english.text()).toContain("Left");
    expect(english.get("button[aria-label='More options']").classes()).toContain("button--icon-only");
    expect(english.findAll("[data-slot='button-group-separator']").length).toBeGreaterThan(0);
    const chips = english.findAll("[data-slot='chip']");
    expect(chips.map((chip) => chip.text())).toEqual(["24", "104"]);
    expect(chips[0].classes()).toEqual(
      expect.arrayContaining(["chip", "chip--accent", "chip--sm", "chip--soft"]),
    );
    const paths = english.findAll("svg path").map((path) => path.attributes("d") ?? "");
    expect(paths.some((d) => d.includes("M3.504"))).toBe(true);
    expect(english.findAll("svg").some((svg) => svg.classes().includes("size-3.5"))).toBe(true);
    const groups = english.findAll("[data-slot='button-group']");
    const forkChevron = english.get("button[aria-label='More fork options']");
    const pinChevron = english.get("button[aria-label='More pin options']");
    expect(groups[1].findAll(".button--tertiary")).toHaveLength(2);
    expect(groups[5].findAll(".button--tertiary")).toHaveLength(2);
    expect(forkChevron.classes()).toContain("button--tertiary");
    expect(pinChevron.classes()).toContain("button--tertiary");
    expect(forkChevron.attributes("aria-haspopup")).toBeUndefined();
    expect(pinChevron.attributes("aria-haspopup")).toBeUndefined();
    expect(english.get("button[aria-label='More options']").attributes("aria-haspopup")).toBe("menu");

    const chinese = mount(BasicZh);
    expect(chinese.text()).toContain("合并拉取请求");
    expect(chinese.text()).toContain("复刻");
    expect(chinese.text()).toContain("扫码支付");
    expect(chinese.text()).toContain("上一页");
    expect(chinese.text()).toContain("照片");
    const forkZh = chinese.get("button[aria-label='更多复刻选项']");
    const pinZh = chinese.get("button[aria-label='更多置顶选项']");
    expect(forkZh.classes()).toContain("button--tertiary");
    expect(pinZh.classes()).toContain("button--tertiary");
    expect(forkZh.attributes("aria-haspopup")).toBeUndefined();
    expect(pinZh.attributes("aria-haspopup")).toBeUndefined();
    expect(chinese.get("button[aria-label='更多选项']").attributes("aria-haspopup")).toBe("menu");
    expect(chinese.get("button[aria-label='点踩']").classes()).toContain("button--tertiary");
  });

  it("keeps the official merge menu copy", () => {
    const english = readFileSync(join(import.meta.dirname, "Basic.vue"), "utf8");
    expect(english).toContain("Create a merge commit");
    expect(english).toContain("All commits from this branch will be added to the base branch");
    expect(english).toContain("Squash and merge");
    expect(english).toContain("Rebase and merge");
    expect(english).toContain('class="max-w-[290px]"');
    expect(english).toContain('placement="bottom end"');

    const chinese = readFileSync(join(import.meta.dirname, "BasicZh.vue"), "utf8");
    expect(chinese).toContain("此分支上的所有提交都将加入基础分支");
    expect(chinese).toContain("此分支上的 14 个提交将合并为一次提交并加入基础分支");
    expect(chinese).toContain("此分支上的 14 个提交将变基后加入基础分支");
  });

  it("opens the official merge menu from the grouped icon button", async () => {
    const wrapper = mount(Basic, { attachTo: document.body });
    const trigger = wrapper.get("button[aria-label='More options']");
    expect(trigger.attributes("aria-haspopup")).toBe("menu");
    expect(trigger.attributes("aria-expanded")).toBe("false");
    pointerClick(trigger.element);
    await nextTick();
    await flushPromises();
    expect(document.body.textContent).toContain("Create a merge commit");
    expect(document.body.textContent).toContain(
      "The 14 commits from this branch will be combined into one commit in the base branch",
    );
    const popover = document.querySelector("[data-slot='dropdown-popover']");
    expect(popover?.className).toContain("max-w-[290px]");
    wrapper.unmount();

    const custom = mount(CustomStyles, { attachTo: document.body });
    expect(custom.get("svg path").attributes("d")).toContain("M2.97 5.47");
    expect(custom.get("svg").classes()).toContain("size-4");
    custom.unmount();
  });

  it("renders every official variant with separators", () => {
    const english = mount(Variants);
    expect(english.text()).toContain("Primary");
    expect(english.text()).toContain("Outline");
    expect(english.text()).toContain("Danger");
    const groups = english.findAll("[data-slot='button-group']");
    expect(groups).toHaveLength(6);
    const variantClass = ["primary", "secondary", "tertiary", "outline", "ghost", "danger"];
    groups.forEach((group, index) => {
      expect(group.find(".button").classes()).toContain(`button--${variantClass[index]}`);
    });
    expect(english.findAll("[data-slot='button-group-separator']")).toHaveLength(12);
    expect(mount(VariantsZh).text()).toContain("线框");
    expect(mount(VariantsZh).text()).toContain("第一项");
  });

  it("renders the official secondary size scale", () => {
    const english = mount(Sizes);
    expect(english.findAll("p").map((label) => label.text())).toEqual([
      "Small",
      "Medium (default)",
      "Large",
    ]);
    const groups = english.findAll("[data-slot='button-group']");
    expect(groups[0].find(".button").classes()).toEqual(expect.arrayContaining(["button--sm", "button--secondary"]));
    expect(groups[1].find(".button").classes()).toContain("button--md");
    expect(groups[2].find(".button").classes()).toContain("button--lg");
    expect(english.findAll("[data-slot='button-group-separator']")).toHaveLength(6);
    expect(mount(SizesZh).findAll("p").map((label) => label.text())).toEqual(["小", "中（默认）", "大"]);
  });

  it("renders horizontal and vertical icon alignment groups", () => {
    const english = mount(Orientation);
    expect(english.text()).toContain("Horizontal");
    expect(english.text()).toContain("Vertical");
    const groups = english.findAll("[data-slot='button-group']");
    expect(groups[0].classes()).toContain("button-group--horizontal");
    expect(groups[1].classes()).toContain("button-group--vertical");
    expect(groups[0].findAll(".button--tertiary")).toHaveLength(4);
    expect(groups[0].findAll(".button--icon-only")).toHaveLength(4);
    expect(english.get("svg path").attributes("d")).toContain("M2.75 2a.75");
    const chinese = mount(OrientationZh);
    expect(chinese.get("button[aria-label='两端对齐']").exists()).toBe(true);
    expect(chinese.text()).toContain("纵向");
  });

  it("renders icon and icon-only groups from the official glyphs", () => {
    const english = mount(WithIcons);
    expect(english.findAll("p").map((label) => label.text())).toEqual(["With icons", "Icon only buttons"]);
    const groups = english.findAll("[data-slot='button-group']");
    expect(groups[0].find(".button").classes()).toContain("button--secondary");
    expect(groups[1].find(".button").classes()).toContain("button--tertiary");
    expect(groups[1].findAll(".button--icon-only")).toHaveLength(3);
    expect(english.get("svg path").attributes("d")).toContain("M9.208");
    expect(english.findAll("[data-slot='button-group-separator']")).toHaveLength(4);
    const chinese = mount(WithIconsZh);
    expect(chinese.text()).toContain("搜索");
    expect(chinese.text()).toContain("仅图标按钮");
    expect(chinese.get("button[aria-label='删除']").exists()).toBe(true);
  });

  it("renders the official full-width stack", () => {
    const english = mount(FullWidth);
    expect(english.get("div").classes()).toContain("w-[400px]");
    const groups = english.findAll("[data-slot='button-group']");
    expect(groups).toHaveLength(2);
    expect(groups.every((group) => group.classes().includes("button-group--full-width"))).toBe(true);
    expect(groups[0].findAll(".button--full-width")).toHaveLength(3);
    expect(groups[1].findAll(".button--icon-only")).toHaveLength(3);
    expect(english.findAll("[data-slot='button-group-separator']")).toHaveLength(4);
    const chinese = mount(FullWidthZh);
    expect(chinese.text()).toContain("第一项");
    expect(chinese.get("button[aria-label='右对齐']").find("[data-slot='button-group-separator']").exists()).toBe(true);
  });

  it("renders the disabled group and the enabled override", () => {
    const english = mount(Disabled);
    expect(english.findAll("p").map((label) => label.text())).toEqual([
      "All buttons disabled",
      "Group disabled, but one button overrides",
    ]);
    const buttons = english.findAll("button");
    expect(buttons).toHaveLength(6);
    expect(buttons.slice(0, 5).every((button) => button.attributes("data-disabled") === "true")).toBe(true);
    expect(buttons[5].attributes("data-disabled")).toBeUndefined();
    expect(buttons[5].text()).toContain("Third (enabled)");
    expect(english.findAll("[data-slot='button-group-separator']")).toHaveLength(4);
    const chinese = mount(DisabledZh);
    expect(chinese.text()).toContain("全部禁用");
    expect(chinese.text()).toContain("第三项（可用）");
    expect(chinese.findAll("button")[5].attributes("data-disabled")).toBeUndefined();
  });

  it("omits separators and uses the official labels", () => {
    const english = mount(WithoutSeparator);
    expect(english.findAll("button").map((button) => button.text())).toEqual(["First", "Second", "Third"]);
    expect(english.find("[data-slot='button-group-separator']").exists()).toBe(false);
    expect(mount(WithoutSeparatorZh).findAll("button").map((button) => button.text())).toEqual([
      "第一项",
      "第二项",
      "第三项",
    ]);
  });

  it("points both docs pages at the matching examples", () => {
    const english = readFileSync(join(docsRoot, "vue/components/button-group.md"), "utf8");
    const chinese = readFileSync(join(docsRoot, "zh/vue/components/button-group.md"), "utf8");
    for (const name of ["Basic", "Variants", "Sizes", "Orientation", "WithIcons", "FullWidth", "Disabled", "WithoutSeparator", "CustomStyles"]) {
      expect(english).toContain(`<Demo name="button-group/${name}" />`);
      expect(chinese).toContain(`<Demo name="button-group/${name}Zh" />`);
    }
    expect(english).toContain("#### Base Classes [!toc]");
    expect(chinese).toContain("#### 基础类 [!toc]");
    expect(english).toContain('import { ButtonGroup, Button } from "@hero-ui-vue/vue";');
    expect(chinese).toContain('import { ButtonGroup, Button } from "@hero-ui-vue/vue";');
  });

  it("documents the docs-only radius correction for Vue Dropdown wrappers", () => {
    const css = readFileSync(join(docsRoot, ".vitepress/theme/style.css"), "utf8");
    expect(css).toContain(".button-group [data-slot=\"dropdown\"]");
    expect(css).toContain("display: contents");
    expect(css).toContain("border-start-start-radius: 0");
  });
});
