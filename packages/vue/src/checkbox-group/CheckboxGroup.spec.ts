import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { Description } from "../description";
import { FieldError } from "../field-error";
import { Form } from "../form";
import { Label } from "../label";
import { Checkbox } from "../checkbox";
import { CheckboxGroup } from "./CheckboxGroup";

function pointerClick(el: Element) {
  el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1 }));
  el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1 }));
}

function groupBox(value: string, label: string) {
  return h(Checkbox, { value }, () => h(Checkbox.Content, () => label));
}

describe("CheckboxGroup", () => {
  it("selects values, ignores disabled and read-only, and exposes RAC data attributes", async () => {
    const selected = ref<string[]>(["a"]);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              CheckboxGroup,
              {
                modelValue: selected.value,
                "onUpdate:modelValue": (value: string[]) => {
                  selected.value = value;
                },
                isReadOnly: true,
                isRequired: true,
                variant: "secondary",
              },
              () => [groupBox("a", "A"), groupBox("b", "B")],
            );
        },
      }),
    );
    const group = wrapper.get("[data-slot='checkbox-group']");
    expect(group.attributes("role")).toBe("group");
    expect(group.attributes("data-readonly")).toBe("true");
    expect(group.attributes("data-required")).toBe("true");
    expect(group.attributes("aria-required")).toBe("true");
    expect(wrapper.get("[data-slot='checkbox']").classes()).toContain("checkbox--secondary");
    pointerClick(wrapper.findAll("[data-slot='checkbox-content']")[1].element);
    await nextTick();
    expect(selected.value).toEqual(["a"]);

    const disabled = mount(
      defineComponent({
        setup() {
          return () =>
            h(CheckboxGroup, { isDisabled: true, defaultValue: [] }, () => groupBox("a", "A"));
        },
      }),
    );
    expect(disabled.get("[data-slot='checkbox-group']").attributes("data-disabled")).toBe("true");
    expect(disabled.get("input").attributes("disabled")).toBeDefined();
    pointerClick(disabled.get("[data-slot='checkbox-content']").element);
    await nextTick();
    expect(disabled.get("[data-slot='checkbox']").attributes("data-selected")).toBeUndefined();
  });

  it("labels the group with a span and describes every checkbox from the group description", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(CheckboxGroup, { name: "interests" }, () => [
              h(Label, () => "Select your interests"),
              h(Description, () => "Choose all that apply"),
              groupBox("coding", "Coding"),
            ]);
        },
      }),
    );
    await nextTick();
    const group = wrapper.get("[data-slot='checkbox-group']");
    const label = wrapper.get("[data-slot='label']");
    const description = wrapper.get("[data-slot='description']");
    expect(label.element.tagName).toBe("SPAN");
    expect(group.attributes("aria-labelledby")).toBe(label.attributes("id"));
    expect(group.attributes("aria-describedby")?.split(/\s+/)).toContain(description.attributes("id"));
    expect(wrapper.get("input").attributes("aria-describedby")?.split(/\s+/)).toContain(
      description.attributes("id"),
    );
    expect(wrapper.get("input").attributes("name")).toBe("interests");
  });

  it("requires every checkbox only until one is selected, then shows FieldError after a native invalid submit", async () => {
    const submitted = ref(false);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Form,
              {
                onSubmit: (event: Event) => {
                  event.preventDefault();
                  submitted.value = true;
                },
              },
              () => [
                h(CheckboxGroup, { isRequired: true, name: "preferences" }, () => [
                  h(Label, () => "Preferences"),
                  groupBox("email", "Email"),
                  groupBox("sms", "SMS"),
                  h(FieldError, () => "Please select at least one notification method."),
                ]),
                h("button", { type: "submit" }, "Submit"),
              ],
            );
        },
      }),
    );
    await nextTick();
    const inputs = wrapper.findAll("input");
    expect(inputs).toHaveLength(2);
    expect(inputs[0].attributes("required")).toBeDefined();
    expect(inputs[1].attributes("required")).toBeDefined();
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);

    const invalid = new Event("invalid", { bubbles: true, cancelable: true });
    inputs[0].element.dispatchEvent(invalid);
    await nextTick();
    expect(invalid.defaultPrevented).toBe(true);
    expect(wrapper.get("[data-slot='checkbox-group']").attributes("data-invalid")).toBe("true");
    expect(wrapper.get("[data-slot='checkbox']").attributes("data-invalid")).toBe("true");
    expect(wrapper.get("[data-slot='field-error']").text()).toBe(
      "Please select at least one notification method.",
    );

    pointerClick(wrapper.findAll("[data-slot='checkbox-content']")[0].element);
    await nextTick();
    expect(wrapper.findAll("input")[0].attributes("required")).toBeUndefined();
    expect(wrapper.findAll("input")[1].attributes("required")).toBeUndefined();
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);
    expect(wrapper.get("[data-slot='checkbox']").attributes("data-selected")).toBe("true");

    submitted.value = false;
    await wrapper.get("form").trigger("submit");
    expect(submitted.value).toBe(true);
  });

  it("shows a group validate error immediately for aria and only after commit for native", async () => {
    const aria = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              CheckboxGroup,
              {
                validationBehavior: "aria",
                defaultValue: ["email"],
                validate: (value: string[]) => (value.includes("sms") ? true : "Add SMS"),
              },
              () => [groupBox("email", "Email"), h(FieldError)],
            );
        },
      }),
    );
    await nextTick();
    expect(aria.get("[data-slot='field-error']").text()).toBe("Add SMS");

    const native = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Form,
              {},
              () =>
                h(
                  CheckboxGroup,
                  {
                    name: "channels",
                    defaultValue: ["email"],
                    validate: (value: string[]) => (value.includes("sms") ? true : "Add SMS"),
                  },
                  () => [groupBox("email", "Email"), h(FieldError)],
                ),
            );
        },
      }),
    );
    await nextTick();
    expect(native.find("[data-slot='field-error']").exists()).toBe(false);
    await native.get("form").trigger("submit");
    await nextTick();
    expect(native.get("[data-slot='field-error']").text()).toBe("Add SMS");
  });

  it("forwards the form attribute and emits focus-within", async () => {
    const focused = ref(false);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              CheckboxGroup,
              {
                form: "prefs",
                onFocus: () => {
                  focused.value = true;
                },
              },
              () => groupBox("a", "A"),
            );
        },
      }),
    );
    expect(wrapper.get("input").attributes("form")).toBe("prefs");
    wrapper.get("input").element.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    await nextTick();
    expect(focused.value).toBe(true);
  });
});
