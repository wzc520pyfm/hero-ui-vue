import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { parseColor, type Color } from "../color";
import { ColorArea } from "../color-area";
import { ColorSlider } from "../color-slider";
import { ColorSwatch } from "../color-swatch";
import { ColorSwatchPicker } from "../color-swatch-picker";
import { Label } from "../label";
import { ColorPicker } from "./index";

function pointerDown(el: Element) {
  el.dispatchEvent(
    new PointerEvent("pointerdown", {
      bubbles: true,
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
      clientX: 8,
      clientY: 8,
    }),
  );
}
function pointerUp(el: Element) {
  el.dispatchEvent(
    new PointerEvent("pointerup", {
      bubbles: true,
      button: 0,
      pointerId: 1,
      pointerType: "mouse",
      clientX: 8,
      clientY: 8,
    }),
  );
}

describe("ColorPicker", () => {
  it("renders trigger and an open popover with composed color primitives", () => {
    const wrapper = mount(ColorPicker, {
      props: { defaultValue: "#0485F7", defaultOpen: true },
      slots: {
        default: () => [
          h(ColorPicker.Trigger, null, () => [h(ColorSwatch), h(Label, null, () => "Pick a color")]),
          h(ColorPicker.Popover, null, () => [
            h(ColorArea, { colorSpace: "hsb", xChannel: "saturation", yChannel: "brightness" }, () =>
              h(ColorArea.Thumb),
            ),
            h(ColorSlider, { channel: "hue", colorSpace: "hsb" }, () =>
              h(ColorSlider.Track, null, () => h(ColorSlider.Thumb)),
            ),
          ]),
        ],
      },
      attachTo: document.body,
    });
    expect(wrapper.get('[data-slot="color-picker"]').classes()).toContain("color-picker");
    expect(wrapper.get('[data-slot="color-picker-trigger"]').classes()).toContain("color-picker__trigger");
    const popover = document.querySelector('[data-slot="color-picker-popover"]');
    expect(popover).toBeTruthy();
    expect(popover?.classList.contains("color-picker__popover")).toBe(true);
    expect(popover?.getAttribute("data-placement")).toBe("bottom left");
    expect(document.querySelector('[data-slot="color-area"]')).toBeTruthy();
    expect(document.querySelector('[data-slot="color-slider"]')).toBeTruthy();
    const swatch = wrapper.get('[data-slot="color-swatch"]');
    expect(swatch.attributes("style") ?? "").toContain("--color-swatch-current");
    wrapper.unmount();
  });

  it("shares color state with composed area / slider / swatch", async () => {
    const current = ref(parseColor("hsb(0, 50%, 50%)"));
    const Dummy = defineComponent({
      components: {
        ColorPicker,
        Trigger: ColorPicker.Trigger,
        Popover: ColorPicker.Popover,
        ColorSwatch,
        ColorSlider,
        Track: ColorSlider.Track,
        Thumb: ColorSlider.Thumb,
      },
      setup() {
        return { current };
      },
      template: `
        <ColorPicker v-model="current" :default-open="true">
          <Trigger><ColorSwatch /></Trigger>
          <Popover>
            <ColorSlider channel="hue" color-space="hsb">
              <Track><Thumb /></Track>
            </ColorSlider>
          </Popover>
        </ColorPicker>
      `,
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const track = document.querySelector('[data-slot="color-slider-track"]') as HTMLElement;
    expect(track).toBeTruthy();
    Object.defineProperty(track, "getBoundingClientRect", {
      configurable: true,
      value: () => ({ left: 0, top: 0, width: 100, height: 20, right: 100, bottom: 20, x: 0, y: 0, toJSON() {} }),
    });
    pointerDown(track);
    track.dispatchEvent(
      new PointerEvent("pointermove", {
        bubbles: true,
        button: 0,
        pointerId: 1,
        pointerType: "mouse",
        clientX: 80,
        clientY: 10,
      }),
    );
    pointerUp(track);
    await nextTick();
    expect(current.value.getChannelValue("hue")).toBeGreaterThan(0);
    wrapper.unmount();
  });

  it("toggles the popover via the trigger and v-model:is-open", async () => {
    const isOpen = ref(false);
    const Dummy = defineComponent({
      components: { ColorPicker, Trigger: ColorPicker.Trigger, Popover: ColorPicker.Popover, ColorSwatch },
      setup() {
        return { isOpen };
      },
      template: `
        <ColorPicker v-model:is-open="isOpen" default-value="#ff0000">
          <Trigger><ColorSwatch /></Trigger>
          <Popover>Panel</Popover>
        </ColorPicker>
      `,
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    expect(document.querySelector('[data-slot="color-picker-popover"]')).toBeNull();
    const trigger = wrapper.get('[data-slot="color-picker-trigger"]');
    pointerDown(trigger.element);
    pointerUp(trigger.element);
    await nextTick();
    expect(isOpen.value).toBe(true);
    expect(document.querySelector('[data-slot="color-picker-popover"]')).toBeTruthy();
    wrapper.unmount();
  });

  it("shares color state with ColorSwatchPicker items", async () => {
    const current = ref(parseColor("#ef4444"));
    const Dummy = defineComponent({
      components: {
        ColorPicker,
        Trigger: ColorPicker.Trigger,
        Popover: ColorPicker.Popover,
        ColorSwatch,
        ColorSwatchPicker,
        Item: ColorSwatchPicker.Item,
        Swatch: ColorSwatchPicker.Swatch,
      },
      setup() {
        return { current };
      },
      template: `
        <ColorPicker v-model="current" :default-open="true">
          <Trigger><ColorSwatch /></Trigger>
          <Popover>
            <ColorSwatchPicker>
              <Item color="#ef4444"><Swatch /></Item>
              <Item color="#3b82f6"><Swatch /></Item>
            </ColorSwatchPicker>
          </Popover>
        </ColorPicker>
      `,
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const items = document.querySelectorAll('[data-slot="color-swatch-picker-item"]');
    expect(items[0]?.getAttribute("data-selected")).toBe("true");
    pointerDown(items[1]!);
    pointerUp(items[1]!);
    await nextTick();
    expect(current.value.toString("hex")).toBe("#3B82F6");
    expect(items[1]?.getAttribute("data-selected")).toBe("true");
    wrapper.unmount();
  });
});
