import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, provide, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Description } from "../description";
import { fieldContextKey, type FieldContext } from "../field";
import { Input } from "../input";
import { TextField } from "../textfield";
import { FieldError, type FieldErrorSlotProps } from "./FieldError";

function fieldStub(options: {
  isInvalid?: boolean;
  validationErrors?: string[];
  registerError?: (id: string) => () => void;
}) {
  return {
    isInvalid: { value: options.isInvalid ?? false },
    validationErrors: { value: options.validationErrors ?? [] },
    validationDetails: { value: null },
    registerError: options.registerError ?? (() => () => {}),
  } as unknown as FieldContext;
}

function host(field: FieldContext, render: () => unknown) {
  return defineComponent({
    setup() {
      provide(fieldContextKey, field);
      return render;
    },
  });
}

describe("FieldError", () => {
  it("renders nothing outside a field", () => {
    const wrapper = mount(FieldError, { slots: { default: "Nope" } });
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);
  });

  it("does not render when the field is valid", () => {
    const wrapper = mount(host(fieldStub({ isInvalid: false }), () => h(FieldError, () => "Nope")));
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);
  });

  it("renders the official span, slot, class, and data-visible without role=alert", () => {
    const wrapper = mount(
      host(fieldStub({ isInvalid: true, validationErrors: ["Too short"] }), () => h(FieldError)),
    );
    const el = wrapper.get("[data-slot='field-error']");
    expect(el.element.tagName.toLowerCase()).toBe("span");
    expect(el.classes()).toContain("field-error");
    expect(el.attributes("data-visible")).toBe("true");
    expect(el.attributes("slot")).toBe("errorMessage");
    expect(el.attributes("role")).toBeUndefined();
    expect(el.text()).toBe("Too short");
  });

  it("joins several validation errors with a space", () => {
    const wrapper = mount(
      host(
        fieldStub({ isInvalid: true, validationErrors: ["Too short", "Needs a number"] }),
        () => h(FieldError),
      ),
    );
    expect(wrapper.get("[data-slot='field-error']").text()).toBe("Too short Needs a number");
  });

  it("exposes validation and defaultChildren on the default scoped slot", () => {
    const wrapper = mount(
      host(fieldStub({ isInvalid: true, validationErrors: ["Invalid email"] }), () =>
        h(FieldError, null, {
          default: (validation: FieldErrorSlotProps) =>
            `${validation.validationErrors.join(",")}|${validation.defaultChildren}`,
        }),
      ),
    );
    expect(wrapper.get("[data-slot='field-error']").text()).toBe("Invalid email|Invalid email");
  });

  it("falls back to defaultChildren when the slot returns null", () => {
    const wrapper = mount(
      host(fieldStub({ isInvalid: true, validationErrors: ["Required"] }), () =>
        h(FieldError, () => null),
      ),
    );
    expect(wrapper.get("[data-slot='field-error']").text()).toBe("Required");
  });

  it("renders nothing when invalid but the message is null", async () => {
    const registered: string[] = [];
    const wrapper = mount(
      host(
        fieldStub({
          isInvalid: true,
          validationErrors: [],
          registerError: (id) => {
            registered.push(id);
            return () => {
              const index = registered.indexOf(id);
              if (index >= 0) registered.splice(index, 1);
            };
          },
        }),
        () => h(FieldError, { id: "missing" }, () => null),
      ),
    );
    await nextTick();
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);
    expect(registered).toEqual([]);
  });

  it("keeps an author id, role, and slot, and merges extra classes", () => {
    const wrapper = mount(
      host(fieldStub({ isInvalid: true }), () =>
        h(
          FieldError,
          {
            id: "username-error",
            role: "alert",
            class: "font-medium",
            slot: "custom",
          },
          () => "Too short",
        ),
      ),
    );
    const el = wrapper.get("[data-slot='field-error']");
    expect(el.attributes("id")).toBe("username-error");
    expect(el.attributes("role")).toBe("alert");
    expect(el.attributes("slot")).toBe("custom");
    expect(el.classes()).toEqual(expect.arrayContaining(["field-error", "font-medium"]));
  });

  it("uses elementType, then as, to override the span host", () => {
    const byType = mount(
      host(fieldStub({ isInvalid: true }), () => h(FieldError, { elementType: "p" }, () => "Hi")),
    );
    expect(byType.get("[data-slot='field-error']").element.tagName.toLowerCase()).toBe("p");

    const byAs = mount(
      host(fieldStub({ isInvalid: true }), () => h(FieldError, { as: "div" }, () => "Hi")),
    );
    expect(byAs.get("[data-slot='field-error']").element.tagName.toLowerCase()).toBe("div");

    const typeWins = mount(
      host(fieldStub({ isInvalid: true }), () =>
        h(FieldError, { elementType: "p", as: "div" }, () => "Hi"),
      ),
    );
    expect(typeWins.get("[data-slot='field-error']").element.tagName.toLowerCase()).toBe("p");
  });

  it("accepts a className function and renderStyle", () => {
    const wrapper = mount(
      host(fieldStub({ isInvalid: true, validationErrors: ["Too short"] }), () =>
        h(
          FieldError,
          {
            className: (state: FieldErrorSlotProps) => (state.isInvalid ? "font-medium" : "hidden"),
            renderStyle: (state: FieldErrorSlotProps) => ({
              color: state.defaultChildren ? "red" : "blue",
            }),
          },
          () => "Too short",
        ),
      ),
    );
    const el = wrapper.get("[data-slot='field-error']");
    expect(el.classes()).toEqual(expect.arrayContaining(["field-error", "font-medium"]));
    expect(el.attributes("style")).toContain("color: red");
  });

  it("puts the error id in aria-describedby only while the message is mounted", async () => {
    const invalid = ref(false);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(TextField, { isInvalid: invalid.value, name: "username" }, () => [
              h(Input),
              h(Description, { id: "username-hint" }, () => "Letters and numbers"),
              h(FieldError, { id: "username-error" }, () => "Too short"),
            ]);
        },
      }),
    );
    await nextTick();
    const input = wrapper.get("input");
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);
    const validDescribedBy = input.attributes("aria-describedby")?.split(/\s+/) ?? [];
    expect(validDescribedBy).toContain("username-hint");
    expect(validDescribedBy).not.toContain("username-error");

    invalid.value = true;
    await nextTick();
    await nextTick();
    const error = wrapper.get("[data-slot='field-error']");
    expect(error.attributes("id")).toBe("username-error");
    expect(error.element.tagName.toLowerCase()).toBe("span");
    expect(error.attributes("slot")).toBe("errorMessage");
    expect(error.attributes("role")).toBeUndefined();
    const invalidDescribedBy = input.attributes("aria-describedby")?.split(/\s+/) ?? [];
    expect(invalidDescribedBy).toContain("username-hint");
    expect(invalidDescribedBy).toContain("username-error");

    invalid.value = false;
    await nextTick();
    await nextTick();
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(false);
    const hiddenDescribedBy = input.attributes("aria-describedby")?.split(/\s+/) ?? [];
    expect(hiddenDescribedBy).toContain("username-hint");
    expect(hiddenDescribedBy).not.toContain("username-error");
  });
});
