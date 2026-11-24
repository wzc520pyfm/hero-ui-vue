import { mount } from "@vue/test-utils";
import { defineComponent, h, ref } from "vue";
import { describe, expect, it, vi } from "vitest";
import { parseColor, type Color } from "../color";
import { getColorSliderTrackBackground } from "../color/gradients";
import { I18nProvider } from "../i18n";
import { Label } from "../label";
import { ColorSlider, getValidColorSpace } from "./index";

function pointer(el: Element, type: "pointerdown" | "pointermove" | "pointerup", x: number, y: number) {
  el.dispatchEvent(
    new PointerEvent(type, {
      bubbles: true,
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
      clientX: x,
      clientY: y,
    }),
  );
}

function stubRect(el: Element, width = 100, height = 20) {
  Object.defineProperty(el, "getBoundingClientRect", {
    configurable: true,
    value: () => ({
      left: 0,
      top: 0,
      width,
      height,
      right: width,
      bottom: height,
      x: 0,
      y: 0,
      toJSON() {},
    }),
  });
}

const anatomy = () => [
  h(Label, null, () => "Hue"),
  h(ColorSlider.Output),
  h(ColorSlider.Track, null, () => h(ColorSlider.Thumb)),
];

describe("getValidColorSpace", () => {
  it("auto-corrects invalid channel / colorSpace combinations", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(getValidColorSpace("red", "hsl")).toBe("rgb");
    expect(getValidColorSpace("lightness", "rgb")).toBe("hsl");
    expect(getValidColorSpace("brightness", "hsl")).toBe("hsb");
    expect(getValidColorSpace("hue", "rgb")).toBe("hsl");
    expect(getValidColorSpace("hue", "hsb")).toBe("hsb");
    expect(getValidColorSpace("alpha", "rgb")).toBe("rgb");
    warn.mockRestore();
  });
});

describe("ColorSlider", () => {
  it("applies official anatomy slots and orientation", () => {
    const wrapper = mount(ColorSlider, {
      props: { channel: "hue", defaultValue: "hsl(0, 100%, 50%)" },
      slots: { default: anatomy },
      attachTo: document.body,
    });
    const root = wrapper.get('[data-slot="color-slider"]');
    expect(root.classes()).toContain("color-slider");
    expect(root.attributes("data-orientation")).toBe("horizontal");
    expect(wrapper.get('[data-slot="color-slider-output"]').text()).toMatch(/0/);
    expect(wrapper.get('[data-slot="color-slider-track"]').classes()).toContain("color-slider__track");
    expect(wrapper.get('[data-slot="color-slider-thumb"]').classes()).toContain("color-slider__thumb");
    const trackStyle = wrapper.get('[data-slot="color-slider-track"]').attributes("style") ?? "";
    expect(trackStyle).toContain("--track-start-color");
    expect(trackStyle).toContain("--track-end-color");
    wrapper.unmount();
  });

  it("updates the channel on track pointer and emits change-end", async () => {
    const current = ref(parseColor("hsl(0, 100%, 50%)"));
    const ends: Color[] = [];
    const Dummy = defineComponent({
      components: { ColorSlider, Output: ColorSlider.Output, Track: ColorSlider.Track, Thumb: ColorSlider.Thumb },
      setup() {
        return { current };
      },
      template: `
        <ColorSlider channel="hue" color-space="hsl" v-model="current" @change-end="onEnd">
          <Output />
          <Track><Thumb /></Track>
        </ColorSlider>
      `,
      methods: {
        onEnd(value: Color) {
          ends.push(value);
        },
      },
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const track = wrapper.get('[data-slot="color-slider-track"]');
    stubRect(track.element, 100, 20);
    pointer(track.element, "pointerdown", 50, 10);
    await wrapper.vm.$nextTick();
    expect(current.value.getChannelValue("hue")).toBeGreaterThan(0);
    pointer(track.element, "pointerup", 50, 10);
    await wrapper.vm.$nextTick();
    expect(ends.length).toBeGreaterThan(0);
    wrapper.unmount();
  });

  it("supports a vertical alpha slider", () => {
    const wrapper = mount(ColorSlider, {
      props: {
        channel: "alpha",
        orientation: "vertical",
        defaultValue: parseColor("hsla(0, 100%, 50%, 0.5)"),
      },
      slots: { default: () => [h(ColorSlider.Track, null, () => h(ColorSlider.Thumb))] },
      attachTo: document.body,
    });
    const root = wrapper.get('[data-slot="color-slider"]');
    expect(root.attributes("data-orientation")).toBe("vertical");
    expect(wrapper.get('[data-slot="color-slider-thumb"]').attributes("aria-orientation")).toBe("vertical");
    wrapper.unmount();
  });

  it("is inert when disabled", async () => {
    const current = ref(parseColor("hsl(40, 100%, 50%)"));
    const Dummy = defineComponent({
      components: { ColorSlider, Track: ColorSlider.Track, Thumb: ColorSlider.Thumb },
      setup() {
        return { current };
      },
      template: `<ColorSlider channel="hue" v-model="current" is-disabled><Track><Thumb /></Track></ColorSlider>`,
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const root = wrapper.get('[data-slot="color-slider"]');
    expect(root.attributes("data-disabled")).toBe("true");
    const track = wrapper.get('[data-slot="color-slider-track"]');
    stubRect(track.element);
    pointer(track.element, "pointerdown", 90, 10);
    await wrapper.vm.$nextTick();
    expect(current.value.getChannelValue("hue")).toBe(40);
    wrapper.unmount();
  });

  it("follows the locale direction for the track, thumb, pointer, and arrow keys", async () => {
    const current = ref(parseColor("hsl(180, 100%, 50%)"));
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "ar-EG" }, () =>
              h(ColorSlider, { channel: "hue", colorSpace: "hsl", modelValue: current.value, "onUpdate:modelValue": (value: Color) => { current.value = value; } }, () => [
                h(ColorSlider.Track, () => h(ColorSlider.Thumb)),
              ]),
            );
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get('[data-slot="color-slider"]');
    expect(root.attributes("dir")).toBe("rtl");
    expect(root.attributes("data-direction")).toBe("rtl");
    expect(getColorSliderTrackBackground(parseColor("hsl(180, 100%, 50%)"), "hue", "horizontal", "rtl")).toContain("to left");
    const track = wrapper.get('[data-slot="color-slider-track"]');
    expect(track.attributes("style")).toContain("to left");
    const thumb = wrapper.get('[data-slot="color-slider-thumb"]');
    expect(thumb.attributes("style")).toContain("right:");
    expect(thumb.attributes("style")).toContain("translate(50%, -50%)");
    stubRect(track.element, 100, 20);
    pointer(track.element, "pointerdown", 0, 10);
    await wrapper.vm.$nextTick();
    const painted = current.value.getChannelValue("hue");
    expect(painted).toBeGreaterThan(180);
    await root.trigger("keydown", { key: "ArrowRight" });
    expect(current.value.getChannelValue("hue")).toBeLessThan(painted);
    wrapper.unmount();
  });

  it("renders official hidden form inputs when name is set", () => {
    const wrapper = mount(ColorSlider, {
      props: { channel: "hue", defaultValue: "hsl(40, 100%, 50%)", name: "accent-hue" },
      slots: { default: () => [h(ColorSlider.Track, null, () => h(ColorSlider.Thumb))] },
      attachTo: document.body,
    });
    const input = wrapper.get('input[type="hidden"]');
    expect(input.attributes("name")).toBe("accent-hue");
    expect(input.attributes("value")).toBe("40");
    wrapper.unmount();
  });
});

