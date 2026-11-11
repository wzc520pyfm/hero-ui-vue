import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { Radio } from "../radio";
import { RadioGroup } from "./index";

describe("RadioGroup", () => {
  it("selects a single radio and emits v-model / change", async () => {
    const value = ref("a");
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              RadioGroup,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (v: string) => {
                  value.value = v;
                },
                orientation: "vertical",
                variant: "secondary",
              },
              () => [
                h(Radio, { value: "a" }, () =>
                  h(Radio.Content, () => [h(Radio.Control, () => h(Radio.Indicator)), "A"]),
                ),
                h(Radio, { value: "b" }, () =>
                  h(Radio.Content, () => [h(Radio.Control, () => h(Radio.Indicator)), "B"]),
                ),
              ],
            );
        },
      }),
    );
    const group = wrapper.get("[data-slot='radio-group']");
    expect(group.attributes("role")).toBe("radiogroup");
    expect(group.attributes("data-orientation")).toBe("vertical");
    expect(group.classes()).toContain("radio-group--secondary");
    const radios = wrapper.findAll("[data-slot='radio']");
    expect(radios[0].attributes("data-selected")).toBe("true");
    const b = wrapper.findAll("[data-slot='radio-content']")[1];
    b.element.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1 }));
    b.element.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1 }));
    await nextTick();
    expect(value.value).toBe("b");
  });
});
