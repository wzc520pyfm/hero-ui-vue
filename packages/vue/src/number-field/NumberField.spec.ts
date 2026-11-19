import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { I18nProvider } from "../i18n";
import { NumberField } from "./index";
import { formatNumber, parseNumber } from "./parse";

describe("number locale helpers", () => {
  it("formats and parses using Intl locale data", () => {
    expect(formatNumber(1234.5, "en-US")).toBe("1,234.5");
    expect(parseNumber("1,234.5", "en-US")).toBe(1234.5);
    expect(parseNumber("1.234,5", "de-DE")).toBe(1234.5);
  });
});

describe("NumberField", () => {
  it("renders official parts and increments with locale formatting", async () => {
    const value = ref(5);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              NumberField,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (v: number | undefined) => {
                  value.value = v ?? 0;
                },
                locale: "en-US",
                step: 2,
                minValue: 0,
                maxValue: 10,
                variant: "primary",
              },
              () => [
                h(NumberField.Group, () => [
                  h(NumberField.DecrementButton),
                  h(NumberField.Input),
                  h(NumberField.IncrementButton),
                ]),
              ],
            );
        },
      }),
    );
    expect(wrapper.get("[data-slot='number-field']").classes()).toContain("number-field");
    const input = wrapper.get("[data-slot='number-field-input']");
    expect((input.element as HTMLInputElement).value).toBe("5");

    const inc = wrapper.get("[data-slot='number-field-increment-button']");
    inc.element.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1 }));
    inc.element.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1 }));
    await nextTick();
    expect(value.value).toBe(7);
  });

  it("formats from I18nProvider when the locale prop is omitted", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "de-DE" }, () =>
              h(NumberField, { defaultValue: 1234.5 }, () =>
                h(NumberField.Group, () => h(NumberField.Input)),
              ),
            );
        },
      }),
    );
    expect((wrapper.get("[data-slot='number-field-input']").element as HTMLInputElement).value).toBe(
      "1.234,5",
    );
    wrapper.unmount();
  });
});
