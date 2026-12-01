import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { describe, expect, it } from "vitest";
import CustomStyles from "./CustomStyles.vue";
import CustomStylesZh from "./CustomStylesZh.vue";
import Default from "./Default.vue";
import Interactive from "./Interactive.vue";
import InteractiveZh from "./InteractiveZh.vue";
import WithCustomIcon from "./WithCustomIcon.vue";
import WithCustomIconZh from "./WithCustomIconZh.vue";

const docsRoot = join(import.meta.dirname, "../../../../");
const circleXmarkPath = "M13.5 8a5.5 5.5 0 1 1-11 0";
const xmarkPath = "M3.47 3.47a.75.75 0 0 1 1.06 0L8 6.94l3.47-3.47";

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

describe("Close Button docs examples", () => {
  it("renders the official default close button", () => {
    const button = mount(Default).get("button");
    expect(button.attributes("aria-label")).toBe("Close");
    expect(button.attributes("data-slot")).toBe("close-button");
    expect(button.classes()).toEqual(expect.arrayContaining(["close-button", "close-button--default"]));
    expect(button.get("svg").attributes("data-slot")).toBe("close-button-icon");
  });

  it("counts presses in the official interactive example", async () => {
    const english = mount(Interactive);
    const button = english.get("button");
    expect(button.attributes("aria-label")).toBe("Close (clicked 0 times)");
    expect(english.text()).toContain("Clicked: 0 times");
    pointerClick(button.element);
    await nextTick();
    expect(button.attributes("aria-label")).toBe("Close (clicked 1 times)");
    expect(english.text()).toContain("Clicked: 1 times");

    const chinese = mount(InteractiveZh);
    expect(chinese.get("button").attributes("aria-label")).toBe("关闭（已点击 0 次）");
    expect(chinese.text()).toContain("已点击：0 次");
    pointerClick(chinese.get("button").element);
    await nextTick();
    expect(chinese.get("button").attributes("aria-label")).toBe("关闭（已点击 1 次）");
    expect(chinese.text()).toContain("已点击：1 次");
  });

  it("renders the official custom and alternative icons", () => {
    const english = mount(WithCustomIcon);
    const buttons = english.findAll("button");
    expect(buttons).toHaveLength(2);
    expect(buttons.map((button) => button.attributes("aria-label"))).toEqual(["Close", "Close"]);
    expect(buttons[0].get("path").attributes("d")).toContain(circleXmarkPath);
    expect(buttons[1].get("path").attributes("d")).toContain(xmarkPath);
    expect(english.text()).toContain("Custom Icon");
    expect(english.text()).toContain("Alternative Icon");
    expect(english.find('[data-slot="close-button-icon"]').exists()).toBe(false);

    const chinese = mount(WithCustomIconZh);
    expect(chinese.text()).toContain("自定义图标");
    expect(chinese.text()).toContain("备选图标");
    expect(chinese.findAll("button")).toHaveLength(2);
    expect(chinese.get("button").get("path").attributes("d")).toContain(circleXmarkPath);
  });

  it("renders the official custom style classes in both locales", () => {
    const english = mount(CustomStyles).get("button");
    expect(english.attributes("aria-label")).toBe("Close");
    expect(english.classes()).toEqual(
      expect.arrayContaining([
        "close-button",
        "close-button--default",
        "size-8",
        "rounded-full",
        "bg-default",
        "text-muted",
        "hover:bg-default-hover",
        "hover:text-foreground",
        "active:scale-95",
      ]),
    );
    expect(mount(CustomStylesZh).get("button").attributes("aria-label")).toBe("关闭");
  });

  it("points both docs pages at the matching examples", () => {
    const english = readFileSync(join(docsRoot, "vue/components/close-button.md"), "utf8");
    const chinese = readFileSync(join(docsRoot, "zh/vue/components/close-button.md"), "utf8");
    expect(english).toContain('<Demo name="close-button/Default" />');
    expect(chinese).toContain('<Demo name="close-button/Default" />');
    for (const name of ["Interactive", "WithCustomIcon", "CustomStyles"]) {
      expect(english).toContain(`<Demo name="close-button/${name}" />`);
      expect(chinese).toContain(`<Demo name="close-button/${name}Zh" />`);
    }
    expect(english).toContain("#### Base Classes [!toc]");
    expect(english).toContain("#### Variant Classes [!toc]");
    expect(chinese).toContain("#### 基础类 [!toc]");
    expect(chinese).toContain("#### 变体类 [!toc]");
    expect(english).toContain(".close-button--custom");
    expect(chinese).toContain(".close-button--custom");
  });
});
