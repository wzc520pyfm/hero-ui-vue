import { defineComponent, h, nextTick } from "vue";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { I18nProvider } from "../i18n";
import { Slider } from "./index";

const DefaultSlider = defineComponent({
  props: {
    modelValue: { type: [Number, Array], default: undefined },
    defaultValue: { type: [Number, Array], default: 40 },
    minValue: { type: Number, default: 0 },
    maxValue: { type: Number, default: 100 },
    step: { type: Number, default: 1 },
    formatOptions: { type: Object, default: undefined },
    locale: { type: String, default: undefined },
    isDisabled: { type: Boolean, default: undefined },
    orientation: { type: String, default: "horizontal" },
  },
  emits: ["update:modelValue", "change", "changeEnd"],
  setup(props, { emit }) {
    return () =>
      h(
        Slider,
        {
          modelValue: props.modelValue,
          defaultValue: props.defaultValue,
          minValue: props.minValue,
          maxValue: props.maxValue,
          step: props.step,
          formatOptions: props.formatOptions,
          locale: props.locale,
          isDisabled: props.isDisabled,
          orientation: props.orientation,
          "onUpdate:modelValue": (value: number | number[]) => emit("update:modelValue", value),
          onChange: (value: number | number[]) => emit("change", value),
          onChangeEnd: (value: number | number[]) => emit("changeEnd", value),
        },
        {
          default: () => [
            h(Slider.Output),
            h(Slider.Track, () => [
              h(Slider.Fill),
              h(Slider.Thumb, { index: 0 }),
              Array.isArray(props.modelValue ?? props.defaultValue)
                ? h(Slider.Thumb, { index: 1 })
                : null,
            ]),
          ],
        },
      );
  },
});

describe("Slider", () => {
  it("renders output, track, fill and thumb with official data slots", () => {
    const wrapper = mount(DefaultSlider);
    expect(wrapper.get('[data-slot="slider"]').attributes("data-orientation")).toBe("horizontal");
    expect(wrapper.get('[data-slot="slider-output"]').text()).toBe("40");
    expect(wrapper.get('[data-slot="slider-track"]').exists()).toBe(true);
    expect(wrapper.get('[data-slot="slider-fill"]').exists()).toBe(true);
    expect(wrapper.get('[data-slot="slider-thumb"]').attributes("role")).toBe("slider");
    expect(wrapper.get('[data-slot="slider-thumb"]').attributes("aria-valuenow")).toBe("40");
  });

  it("moves the thumb with arrow keys and emits v-model + change", async () => {
    const wrapper = mount(DefaultSlider, { props: { modelValue: 40 } });
    await wrapper.get('[data-slot="slider-thumb"]').trigger("keydown", { key: "ArrowRight" });
    expect(wrapper.emitted("update:modelValue")?.at(-1)?.[0]).toBe(41);
    expect(wrapper.emitted("change")?.at(-1)?.[0]).toBe(41);
    expect(wrapper.emitted("changeEnd")?.at(-1)?.[0]).toBe(41);
  });

  it("supports a range value as a number array", async () => {
    const wrapper = mount(DefaultSlider, { props: { modelValue: [20, 80] } });
    const thumbs = wrapper.findAll('[data-slot="slider-thumb"]');
    expect(thumbs).toHaveLength(2);
    expect(wrapper.get('[data-slot="slider-output"]').text()).toBe("20 – 80");
    await thumbs[0]!.trigger("keydown", { key: "ArrowRight" });
    expect(wrapper.emitted("update:modelValue")?.at(-1)?.[0]).toEqual([21, 80]);
  });

  it("takes direction from the resolved locale, not document dir", async () => {
    document.documentElement.setAttribute("dir", "ltr");
    const fromProvider = mount(
      defineComponent({
        setup() {
          return () => h(I18nProvider, { locale: "ar-EG" }, () => h(DefaultSlider, { modelValue: 40 }));
        },
      }),
    );
    expect(fromProvider.get('[data-slot="slider"]').attributes("data-direction")).toBe("rtl");
    expect(fromProvider.get('[data-slot="slider"]').attributes("dir")).toBe("rtl");
    fromProvider.unmount();

    const arabic = mount(DefaultSlider, { props: { locale: "ar-EG", modelValue: 40 } });
    expect(arabic.get('[data-slot="slider"]').attributes("dir")).toBe("rtl");
    await arabic.get('[data-slot="slider-thumb"]').trigger("keydown", { key: "ArrowRight" });
    expect(arabic.emitted("change")?.at(-1)?.[0]).toBe(39);
    arabic.unmount();

    document.documentElement.setAttribute("dir", "rtl");
    const english = mount(DefaultSlider, { props: { locale: "en-US", modelValue: 40 } });
    expect(english.get('[data-slot="slider"]').attributes("data-direction")).toBe("ltr");
    expect(english.get('[data-slot="slider"]').attributes("dir")).toBe("ltr");
    await english.get('[data-slot="slider-thumb"]').trigger("keydown", { key: "ArrowRight" });
    expect(english.emitted("change")?.at(-1)?.[0]).toBe(41);
    english.unmount();
    document.documentElement.removeAttribute("dir");
  });

  it("formats values with locale + formatOptions", () => {
    const wrapper = mount(DefaultSlider, {
      props: {
        defaultValue: 40,
        locale: "en-US",
        formatOptions: { style: "currency", currency: "USD" },
      },
    });
    expect(wrapper.get('[data-slot="slider-output"]').text()).toMatch(/\$40/);
  });

  it("does not move when disabled", async () => {
    const wrapper = mount(DefaultSlider, { props: { modelValue: 40, isDisabled: true } });
    expect(wrapper.get('[data-slot="slider"]').attributes("data-disabled")).toBe("true");
    await wrapper.get('[data-slot="slider-thumb"]').trigger("keydown", { key: "ArrowRight" });
    expect(wrapper.emitted("change")).toBeUndefined();
  });

  it("renders steps and marks with filled state", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Slider, { defaultValue: 50, step: 25 }, () => [
              h(Slider.Track, () => [
                h(Slider.Fill),
                h(Slider.Thumb),
                h(Slider.Steps),
                h(Slider.Marks, () => [
                  h(Slider.Mark, { value: 0 }),
                  h(Slider.Mark, { value: 50 }),
                  h(Slider.Mark, { value: 100 }),
                ]),
              ]),
            ]);
        },
      }),
    );
    expect(wrapper.findAll('[data-slot="slider-step"]')).toHaveLength(5);
    const marks = wrapper.findAll('[data-slot="slider-mark"]');
    expect(marks).toHaveLength(3);
    expect(marks[1]!.attributes("data-filled")).toBe("true");
    expect(marks[1]!.text()).toBe("50");
  });
});

describe("Slider layout regression", () => {
  it("centers the thumb with a translate transform (horizontal)", () => {
    const wrapper = mount(DefaultSlider, { props: { modelValue: 40 } });
    const thumb = wrapper.get('[data-slot="slider-thumb"]');
    expect(thumb.attributes("style")).toContain("translate(-50%, -50%)");
  });

  it("positions the vertical thumb with bottom + translate(-50%, 50%)", () => {
    for (const value of [0, 50, 100]) {
      const wrapper = mount(DefaultSlider, { props: { modelValue: value, orientation: "vertical" } });
      const thumb = wrapper.get('[data-slot="slider-thumb"]');
      const style = thumb.attributes("style") ?? "";
      expect(style).toContain(`bottom: ${value}%`);
      expect(style).toContain("transform: translate(-50%, 50%)");
      wrapper.unmount();
    }
  });

  it("positions the RTL horizontal thumb with right + translate(50%, -50%)", () => {
    for (const value of [0, 50, 100]) {
      const wrapper = mount(DefaultSlider, { props: { modelValue: value, locale: "ar-EG" } });
      const thumb = wrapper.get('[data-slot="slider-thumb"]');
      const style = thumb.attributes("style") ?? "";
      expect(style).toContain(`right: ${value}%`);
      expect(style).toContain("transform: translate(50%, -50%)");
      wrapper.unmount();
    }
  });

  it("positions the RTL horizontal thumb via I18nProvider with right + translate(50%, -50%)", () => {
    document.documentElement.setAttribute("dir", "ltr");
    for (const value of [0, 50, 100]) {
      const wrapper = mount(
        defineComponent({
          setup() {
            return () => h(I18nProvider, { locale: "ar-EG" }, () => h(DefaultSlider, { modelValue: value }));
          },
        }),
      );
      const thumb = wrapper.get('[data-slot="slider-thumb"]');
      const style = thumb.attributes("style") ?? "";
      expect(style).toContain(`right: ${value}%`);
      expect(style).toContain("transform: translate(50%, -50%)");
      wrapper.unmount();
    }
    document.documentElement.removeAttribute("dir");
  });
});
