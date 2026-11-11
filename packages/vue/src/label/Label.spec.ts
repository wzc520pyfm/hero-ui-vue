import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, provide } from "vue";
import { fieldContextKey, type FieldContext } from "../field";
import { Label } from "./Label";

function FieldHost(overrides: Partial<FieldContext> = {}) {
  return defineComponent({
    components: { Label },
    setup(_, { slots }) {
      provide(fieldContextKey, {
        id: "field-1",
        inputId: "field-1-input",
        name: { value: "email" },
        isDisabled: { value: true },
        isInvalid: { value: true },
        isRequired: { value: true },
        isReadOnly: { value: false },
        validationErrors: { value: [] },
        validationDetails: { value: null },
        validationBehavior: { value: "native" },
        describedBy: { value: undefined },
        labelledBy: { value: undefined },
        labelAs: { value: "label" },
        registerDescription: () => () => {},
        registerError: () => () => {},
        registerLabel: () => () => {},
        clearServerError: () => {},
        setNativeValidity: () => {},
        setCustomErrors: () => {},
        ...overrides,
      } as unknown as FieldContext);
      return () => slots.default?.();
    },
  });
}

describe("Label", () => {
  it("applies official classes, data-slot, and htmlFor", () => {
    const wrapper = mount(Label, {
      props: { htmlFor: "name", isRequired: true, isDisabled: true, isInvalid: true },
      slots: { default: "Name" },
    });
    const el = wrapper.get("label");
    expect(el.attributes("data-slot")).toBe("label");
    expect(el.attributes("for")).toBe("name");
    expect(el.classes()).toEqual(
      expect.arrayContaining(["label", "label--required", "label--disabled", "label--invalid"]),
    );
    expect(el.text()).toBe("Name");
  });

  it("omits state modifier classes when flags are off", () => {
    const wrapper = mount(Label, { slots: { default: "Email" } });
    expect(wrapper.get("label").classes()).toEqual(["label"]);
  });

  it("inherits field context and associates htmlFor with the field input id", () => {
    const Host = FieldHost();
    const wrapper = mount(
      defineComponent({
        components: { Host, Label },
        template: `<Host><Label>Email</Label></Host>`,
      }),
    );
    const el = wrapper.get("label");
    expect(el.attributes("for")).toBe("field-1-input");
    expect(el.classes()).toEqual(
      expect.arrayContaining(["label--required", "label--disabled", "label--invalid"]),
    );
  });

  it("accepts the Vue for alias of htmlFor", () => {
    const wrapper = mount(Label, {
      props: { for: "email" },
      slots: { default: "Email" },
    });
    expect(wrapper.get("label").attributes("for")).toBe("email");
  });
});
