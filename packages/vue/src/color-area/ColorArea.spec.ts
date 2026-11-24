import { mount } from "@vue/test-utils";
import { defineComponent, h, ref } from "vue";
import { describe, expect, it } from "vitest";
import { parseColor, type Color } from "../color";
import { I18nProvider } from "../i18n";
import { ColorArea } from "./index";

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

function stubRect(el: Element) {
  Object.defineProperty(el, "getBoundingClientRect", {
    configurable: true,
    value: () => ({
      left: 0,
      top: 0,
      width: 100,
      height: 100,
      right: 100,
      bottom: 100,
      x: 0,
      y: 0,
      toJSON() {},
    }),
  });
}

describe("ColorArea", () => {
  it("applies official slots, showDots, and CSS variables", () => {
    const wrapper = mount(ColorArea, {
      props: { defaultValue: "hsb(0, 100%, 100%)", showDots: true },
      slots: { default: () => h(ColorArea.Thumb) },
      attachTo: document.body,
    });
    const root = wrapper.get('[data-slot="color-area"]');
    expect(root.classes()).toEqual(expect.arrayContaining(["color-area", "color-area--show-dots"]));
    expect(root.attributes("style") ?? "").toContain("--color-area-background");
    const thumb = wrapper.get('[data-slot="color-area-thumb"]');
    expect(thumb.classes()).toContain("color-area__thumb");
    expect(thumb.attributes("style") ?? "").toContain("--color-area-thumb-color");
    expect(thumb.attributes("role")).toBe("slider");
    wrapper.unmount();
  });

  it("updates the color on pointer drag and emits change / change-end", async () => {
    const current = ref(parseColor("hsb(0, 50%, 50%)"));
    const changes: Color[] = [];
    const ends: Color[] = [];
    const Dummy = defineComponent({
      components: { ColorArea, Thumb: ColorArea.Thumb },
      setup() {
        return { current };
      },
      template: `<ColorArea color-space="hsb" x-channel="saturation" y-channel="brightness" v-model="current" @change="onChange" @change-end="onEnd"><Thumb /></ColorArea>`,
      methods: {
        onChange(value: Color) {
          changes.push(value);
        },
        onEnd(value: Color) {
          ends.push(value);
        },
      },
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const root = wrapper.get('[data-slot="color-area"]');
    stubRect(root.element);
    pointer(root.element, "pointerdown", 80, 20);
    await wrapper.vm.$nextTick();
    expect(changes.length).toBeGreaterThan(0);
    expect(current.value.getChannelValue("saturation")).toBeGreaterThan(50);
    expect(current.value.getChannelValue("brightness")).toBeGreaterThan(50);
    pointer(root.element, "pointerup", 80, 20);
    await wrapper.vm.$nextTick();
    expect(ends.length).toBeGreaterThan(0);
    wrapper.unmount();
  });

  it("mirrors the x axis for an RTL locale", async () => {
    const current = ref(parseColor("hsb(0, 20%, 80%)"));
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "ar-EG" }, () =>
              h(ColorArea, {
                modelValue: current.value,
                "onUpdate:modelValue": (value: Color) => {
                  current.value = value;
                },
              }, () => h(ColorArea.Thumb)),
            );
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get('[data-slot="color-area"]');
    expect(root.attributes("dir")).toBe("rtl");
    const style = root.attributes("style") ?? "";
    expect(style).toContain("to left");
    const thumb = wrapper.get('[data-slot="color-area-thumb"]');
    expect(thumb.attributes("style")).toContain("right:");
    expect(thumb.attributes("style")).toContain("translate(50%, -50%)");
    stubRect(root.element);
    pointer(root.element, "pointerdown", 0, 50);
    await wrapper.vm.$nextTick();
    expect(current.value.getChannelValue("saturation")).toBeGreaterThan(20);
    const painted = current.value.getChannelValue("saturation");
    await root.trigger("keydown", { key: "ArrowRight" });
    expect(current.value.getChannelValue("saturation")).toBeLessThan(painted);
    wrapper.unmount();
  });

  it("is inert when disabled", async () => {
    const current = ref(parseColor("hsb(0, 50%, 50%)"));
    const Dummy = defineComponent({
      components: { ColorArea, Thumb: ColorArea.Thumb },
      setup() {
        return { current };
      },
      template: `<ColorArea v-model="current" is-disabled><Thumb /></ColorArea>`,
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const root = wrapper.get('[data-slot="color-area"]');
    expect(root.attributes("data-disabled")).toBe("true");
    stubRect(root.element);
    pointer(root.element, "pointerdown", 90, 10);
    await wrapper.vm.$nextTick();
    expect(current.value.getChannelValue("saturation")).toBe(50);
    wrapper.unmount();
  });
});
