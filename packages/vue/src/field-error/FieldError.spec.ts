import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, provide, ref } from "vue";
import { fieldContextKey, type FieldContext } from "../field";
import { FieldError } from "./FieldError";

describe("FieldError", () => {
  it("does not render when the field is valid", () => {
    const Host = defineComponent({
      components: { FieldError },
      setup() {
        provide(fieldContextKey, {
          isInvalid: { value: false },
          validationErrors: { value: [] },
          validationDetails: { value: null },
          registerError: () => () => {},
        } as unknown as FieldContext);
      },
      template: `<FieldError>Nope</FieldError>`,
    });
    const wrapper = mount(Host);
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);
  });

  it("renders official class, data-visible, and default messages when invalid", () => {
    const Host = defineComponent({
      components: { FieldError },
      setup() {
        provide(fieldContextKey, {
          isInvalid: { value: true },
          validationErrors: { value: ["Too short"] },
          validationDetails: { value: null },
          registerError: () => () => {},
        } as unknown as FieldContext);
      },
      template: `<FieldError />`,
    });
    const wrapper = mount(Host);
    const el = wrapper.get("[data-slot='field-error']");
    expect(el.classes()).toContain("field-error");
    expect(el.attributes("data-visible")).toBe("true");
    expect(el.attributes("role")).toBe("alert");
    expect(el.text()).toBe("Too short");
  });

  it("exposes validation on the default scoped slot", () => {
    const isInvalid = ref(true);
    const Host = defineComponent({
      components: { FieldError },
      setup() {
        provide(fieldContextKey, {
          isInvalid,
          validationErrors: { value: ["Invalid email"] },
          validationDetails: { value: null },
          registerError: () => () => {},
        } as unknown as FieldContext);
        return { isInvalid };
      },
      template: `<FieldError v-slot="{ validationErrors }">{{ validationErrors.join(',') }}</FieldError>`,
    });
    const wrapper = mount(Host);
    expect(wrapper.get("[data-slot='field-error']").text()).toBe("Invalid email");
  });
});
