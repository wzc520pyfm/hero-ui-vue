import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { Description } from "../description";
import { FieldError } from "../field-error";
import { Label } from "../label";
import { Checkbox } from "./index";
import { CheckboxGroup } from "../checkbox-group";

function pointerClick(el: Element) {
  el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1 }));
  el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1 }));
}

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
    expect(content.element.tagName).toBe("LABEL");
    pointerClick(content.element);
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
    pointerClick(b.element);
    await nextTick();
    expect(value.value).toEqual(["a", "b"]);
  });

  it("emits the post-toggle boolean from a checkbox inside a controlled group", async () => {
    const value = ref<string[]>([]);
    const changes: boolean[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              CheckboxGroup,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (next: string[]) => {
                  value.value = next;
                },
              },
              () =>
                h(
                  Checkbox,
                  {
                    value: "b",
                    onChange: (next: boolean) => {
                      changes.push(next);
                    },
                  },
                  () => h(Checkbox.Content, () => "B"),
                ),
            );
        },
      }),
    );

    const content = wrapper.get("[data-slot='checkbox-content']");
    pointerClick(content.element);
    await nextTick();
    expect(changes).toEqual([true]);
    expect(value.value).toEqual(["b"]);

    pointerClick(content.element);
    await nextTick();
    expect(changes).toEqual([true, false]);
    expect(value.value).toEqual([]);
  });

  it("emits the post-toggle boolean from a checkbox inside an uncontrolled group", async () => {
    const changes: boolean[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(CheckboxGroup, { defaultValue: [] }, () =>
              h(
                Checkbox,
                {
                  value: "b",
                  onChange: (next: boolean) => {
                    changes.push(next);
                  },
                },
                () => h(Checkbox.Content, () => "B"),
              ),
            );
        },
      }),
    );

    const content = wrapper.get("[data-slot='checkbox-content']");
    pointerClick(content.element);
    await nextTick();
    expect(changes).toEqual([true]);
    expect(wrapper.get("[data-slot='checkbox']").attributes("data-selected")).toBe("true");

    pointerClick(content.element);
    await nextTick();
    expect(changes).toEqual([true, false]);
    expect(wrapper.get("[data-slot='checkbox']").attributes("data-selected")).toBeUndefined();
  });

  it("keeps the default dash mounted so indeterminate opacity can fade", async () => {
    const isIndeterminate = ref(false);
    const isSelected = ref(false);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Checkbox,
              {
                isIndeterminate: isIndeterminate.value,
                isSelected: isSelected.value,
              },
              () =>
                h(Checkbox.Content, () => [
                  h(Checkbox.Control, () => h(Checkbox.Indicator)),
                  h(Label, () => "Accept terms"),
                ]),
            );
        },
      }),
    );

    const field = wrapper.get("[data-slot='checkbox']");
    const checkmark = wrapper.get("[data-slot='checkbox-default-indicator--checkmark']").element;
    const dash = wrapper.get("[data-slot='checkbox-default-indicator--indeterminate']").element;

    expect(field.attributes("data-indeterminate")).toBeUndefined();
    expect(checkmark.getAttribute("stroke-dashoffset")).toBe("66");
    expect(dash.getAttribute("aria-hidden")).toBe("true");

    isIndeterminate.value = true;
    await nextTick();
    expect(field.attributes("data-indeterminate")).toBe("true");
    expect(wrapper.get("[data-slot='checkbox-default-indicator--checkmark']").element).toBe(checkmark);
    expect(checkmark.getAttribute("stroke-dashoffset")).toBe("66");
    expect(wrapper.get("[data-slot='checkbox-default-indicator--indeterminate']").element).toBe(dash);

    isIndeterminate.value = false;
    await nextTick();
    expect(field.attributes("data-indeterminate")).toBeUndefined();
    expect(wrapper.get("[data-slot='checkbox-default-indicator--checkmark']").element).toBe(checkmark);
    expect(checkmark.getAttribute("stroke-dashoffset")).toBe("66");
    expect(wrapper.get("[data-slot='checkbox-default-indicator--indeterminate']").element).toBe(dash);

    isSelected.value = true;
    await nextTick();
    expect(field.attributes("data-indeterminate")).toBeUndefined();
    expect(field.attributes("data-selected")).toBe("true");
    expect(wrapper.get("[data-slot='checkbox-default-indicator--checkmark']").element).toBe(checkmark);
    expect(checkmark.getAttribute("stroke-dashoffset")).toBe("44");
    expect(wrapper.get("[data-slot='checkbox-default-indicator--indeterminate']").element).toBe(dash);
  });

  it("renders only custom indicator children while indeterminate", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Checkbox,
              { isIndeterminate: true },
              () =>
                h(Checkbox.Content, () => [
                  h(Checkbox.Control, () =>
                    h(Checkbox.Indicator, (state: { isIndeterminate?: boolean }) =>
                      state?.isIndeterminate ? h("span", "partial") : null,
                    ),
                  ),
                  h(Label, () => "Accept terms"),
                ]),
            );
        },
      }),
    );

    expect(wrapper.get("[data-slot='checkbox-indicator']").text()).toBe("partial");
    expect(wrapper.find("[data-slot='checkbox-default-indicator--indeterminate']").exists()).toBe(false);
    expect(wrapper.find("[data-slot='checkbox-default-indicator--checkmark']").exists()).toBe(false);
  });

  it("keeps data-selected when the checkbox is also indeterminate", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Checkbox, { isSelected: true, isIndeterminate: true }, () =>
              h(Checkbox.Content, () => h(Checkbox.Control, () => h(Checkbox.Indicator))),
            );
        },
      }),
    );
    const field = wrapper.get("[data-slot='checkbox']");
    const content = wrapper.get("[data-slot='checkbox-content']");
    expect(field.attributes("data-selected")).toBe("true");
    expect(field.attributes("data-indeterminate")).toBe("true");
    expect(content.attributes("data-selected")).toBe("true");
    expect(content.attributes("data-indeterminate")).toBe("true");
    expect((wrapper.get("input").element as HTMLInputElement).indeterminate).toBe(true);
    expect(wrapper.get("input").attributes("id")).toBeTruthy();
  });

  it("associates an external label with the input id and toggles from the input change", async () => {
    const selected = ref(false);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Checkbox, {
              id: "label-marketing",
              isSelected: selected.value,
              "onUpdate:isSelected": (value: boolean) => {
                selected.value = value;
              },
              "aria-label": "Send me marketing emails",
            }, () =>
              h(Checkbox.Content, () => h(Checkbox.Control, () => h(Checkbox.Indicator))),
            );
        },
      }),
    );
    const input = wrapper.get("input");
    expect(input.attributes("id")).toBe("label-marketing");
    expect(input.attributes("aria-label")).toBe("Send me marketing emails");
    expect(wrapper.get("[data-slot='checkbox']").attributes("aria-label")).toBeUndefined();
    input.element.dispatchEvent(new Event("change", { bubbles: true }));
    await nextTick();
    expect(selected.value).toBe(true);
  });

  it("describes the input with Description and shows aria validate errors", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Checkbox,
              {
                validationBehavior: "aria",
                validate: (isSelected: boolean) => (isSelected ? true : "Please subscribe to continue"),
              },
              () => [
                h(Checkbox.Content, () => [
                  h(Checkbox.Control, () => h(Checkbox.Indicator)),
                  "Subscribe",
                ]),
                h(Description, () => "Weekly notes"),
                h(FieldError),
              ],
            );
        },
      }),
    );
    await nextTick();
    const input = wrapper.get("input").element;
    const description = wrapper.get("[data-slot='description']");
    expect(input.getAttribute("aria-describedby")?.split(/\s+/)).toContain(description.attributes("id"));
    expect(wrapper.get("[data-slot='checkbox']").attributes("data-invalid")).toBe("true");
    expect(wrapper.get("[data-slot='field-error']").text()).toBe("Please subscribe to continue");
  });

  it("does not render default icons when a custom indicator returns null", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Checkbox, () =>
              h(Checkbox.Content, () =>
                h(Checkbox.Control, () => h(Checkbox.Indicator, () => null)),
              ),
            );
        },
      }),
    );
    expect(wrapper.find("[data-slot='checkbox-default-indicator--checkmark']").exists()).toBe(false);
    expect(wrapper.find("[data-slot='checkbox-default-indicator--indeterminate']").exists()).toBe(false);
  });

  it("ignores Enter on the label and still toggles from the native input", async () => {
    const selected = ref(false);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Checkbox, {
              isSelected: selected.value,
              "onUpdate:isSelected": (value: boolean) => {
                selected.value = value;
              },
            }, () => h(Checkbox.Content, () => "Accept"));
        },
      }),
    );
    const content = wrapper.get("[data-slot='checkbox-content']");
    content.element.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    content.element.dispatchEvent(new KeyboardEvent("keyup", { key: "Enter", bubbles: true }));
    await nextTick();
    expect(selected.value).toBe(false);
    wrapper.get("input").element.dispatchEvent(new Event("change", { bubbles: true }));
    await nextTick();
    expect(selected.value).toBe(true);
  });

  it("keeps native validate quiet until commit, and exposes required only for native behavior", async () => {
    const nativeSelected = ref(true);
    const native = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Checkbox,
              {
                isRequired: true,
                isSelected: nativeSelected.value,
                "onUpdate:isSelected": (value: boolean) => {
                  nativeSelected.value = value;
                },
                validate: (isSelected: boolean) => (isSelected ? true : "Please subscribe to continue"),
              },
              () => [
                h(Checkbox.Content, () => "Subscribe"),
                h(FieldError),
              ],
            );
        },
      }),
    );
    expect(native.get("input").attributes("required")).toBeDefined();
    expect(native.find("[data-slot='field-error']").exists()).toBe(false);

    pointerClick(native.get("[data-slot='checkbox-content']").element);
    await nextTick();
    expect(nativeSelected.value).toBe(false);
    expect(native.get("[data-slot='field-error']").text()).toBe("Please subscribe to continue");

    const aria = mount(
      defineComponent({
        setup() {
          return () =>
            h(Checkbox, { isRequired: true, validationBehavior: "aria" }, () =>
              h(Checkbox.Content, () => "Subscribe"),
            );
        },
      }),
    );
    expect(aria.get("input").attributes("required")).toBeUndefined();
    expect(aria.get("input").attributes("aria-required")).toBe("true");

    const readOnly = ref(true);
    const readOnlyBox = mount(
      defineComponent({
        setup() {
          return () =>
            h(Checkbox, {
              isReadOnly: true,
              isSelected: readOnly.value,
              "onUpdate:isSelected": (value: boolean) => {
                readOnly.value = value;
              },
            }, () => h(Checkbox.Content, () => "Locked"));
        },
      }),
    );
    expect(readOnlyBox.get("[data-slot='checkbox']").attributes("data-readonly")).toBe("true");
    pointerClick(readOnlyBox.get("[data-slot='checkbox-content']").element);
    await nextTick();
    expect(readOnly.value).toBe(true);
  });
});
