import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { Label } from "../label";
import { Checkbox } from "./index";
import { CheckboxGroup } from "../checkbox-group";

describe("Checkbox", () => {
  it("toggles v-model:is-selected, emits data-selected only when on, and supports groups", async () => {
    const selected = ref(false);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Checkbox,
              {
                isSelected: selected.value,
                "onUpdate:isSelected": (v: boolean) => {
                  selected.value = v;
                },
                variant: "secondary",
              },
              () =>
                h(Checkbox.Content, () => [
                  h(Checkbox.Control, () => h(Checkbox.Indicator)),
                  h(Label, () => "Accept"),
                ]),
            );
        },
      }),
    );
    const root = wrapper.get("[data-slot='checkbox']");
    expect(root.classes()).toEqual(expect.arrayContaining(["checkbox", "checkbox--secondary"]));
    expect(root.attributes("data-selected")).toBeUndefined();
    const content = wrapper.get("[data-slot='checkbox-content']");
    content.element.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1 }));
    content.element.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1 }));
    await nextTick();
    expect(selected.value).toBe(true);
  });

  it("shares selection through CheckboxGroup v-model", async () => {
    const value = ref<string[]>(["a"]);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              CheckboxGroup,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (v: string[]) => {
                  value.value = v;
                },
              },
              () => [
                h(Checkbox, { value: "a" }, () => h(Checkbox.Content, () => "A")),
                h(Checkbox, { value: "b" }, () => h(Checkbox.Content, () => "B")),
              ],
            );
        },
      }),
    );
    expect(wrapper.get("[data-slot='checkbox-group']").attributes("role")).toBe("group");
    const boxes = wrapper.findAll("[data-slot='checkbox']");
    expect(boxes[0].attributes("data-selected")).toBe("true");
    expect(boxes[1].attributes("data-selected")).toBeUndefined();
    const b = wrapper.findAll("[data-slot='checkbox-content']")[1];
    b.element.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1 }));
    b.element.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1 }));
    await nextTick();
    expect(value.value).toEqual(["a", "b"]);
  });
});
