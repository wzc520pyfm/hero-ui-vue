import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, ref } from "vue";
import { parseColor } from "../color";
import { ColorSwatchPicker } from "./index";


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

function mountPicker(props: Record<string, unknown> = {}, colors = ["#F43F5E", "#D946EF", "#8B5CF6"]) {
  const Dummy = defineComponent({
    components: {
      ColorSwatchPicker,
      Item: ColorSwatchPicker.Item,
      Swatch: ColorSwatchPicker.Swatch,
      Indicator: ColorSwatchPicker.Indicator,
    },
    setup() {
      return { props, colors };
    },
    template: `
      <ColorSwatchPicker v-bind="props">
        <Item v-for="c in colors" :key="c" :color="c">
          <Swatch />
          <Indicator />
        </Item>
      </ColorSwatchPicker>
    `,
  });
  return mount(Dummy, { attachTo: document.body });
}

describe("ColorSwatchPicker", () => {
  it("applies official layout / size / variant classes and compound slots", () => {
    const wrapper = mountPicker({ layout: "stack", size: "sm", variant: "square" });
    const root = wrapper.get('[data-slot="color-swatch-picker"]');
    expect(root.classes()).toEqual(
      expect.arrayContaining([
        "color-swatch-picker",
        "color-swatch-picker--stack",
        "color-swatch-picker--sm",
        "color-swatch-picker--square",
      ]),
    );
    expect(root.attributes("role")).toBe("listbox");
    expect(wrapper.findAll('[data-slot="color-swatch-picker-item"]')).toHaveLength(3);
    expect(wrapper.findAll('[data-slot="color-swatch-picker-swatch"]')).toHaveLength(3);
    expect(wrapper.findAll('[data-slot="color-swatch-picker-indicator"]')).toHaveLength(3);
    expect(wrapper.findAll('[data-slot="color-swatch-picker-checkmark"]')).toHaveLength(3);
    wrapper.unmount();
  });

  it("selects an item on click and emits v-model / change with a Color", async () => {
    const current = ref<unknown>();
    const changes: unknown[] = [];
    const Dummy = defineComponent({
      components: {
        ColorSwatchPicker,
        Item: ColorSwatchPicker.Item,
        Swatch: ColorSwatchPicker.Swatch,
        Indicator: ColorSwatchPicker.Indicator,
      },
      setup() {
        return { current };
      },
      template: `
        <ColorSwatchPicker v-model="current" @change="onChange">
          <Item color="#F43F5E"><Swatch /><Indicator /></Item>
          <Item color="#8B5CF6"><Swatch /><Indicator /></Item>
        </ColorSwatchPicker>
      `,
      methods: {
        onChange(value: unknown) {
          changes.push(value);
        },
      },
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const items = wrapper.findAll('[data-slot="color-swatch-picker-item"]');
    pointerDown(items[1].element);
    pointerUp(items[1].element);
    await wrapper.vm.$nextTick();
    expect(current.value).toBeTruthy();
    expect((current.value as { toString: (f: string) => string }).toString("hex")).toBe("#8b5cf6");
    expect(changes).toHaveLength(1);
    expect(items[1].attributes("data-selected")).toBe("true");
    expect(items[0].attributes("data-selected")).toBeUndefined();
    wrapper.unmount();
  });

  it("marks a defaultValue item as selected and sets data-light-color on light swatches", () => {
    const wrapper = mountPicker({ defaultValue: "#F43F5E" }, ["#F43F5E", "#FFFFFF"]);
    const items = wrapper.findAll('[data-slot="color-swatch-picker-item"]');
    expect(items[0].attributes("data-selected")).toBe("true");
    expect(items[0].attributes("aria-selected")).toBe("true");
    const indicators = wrapper.findAll('[data-slot="color-swatch-picker-indicator"]');
    expect(indicators[1].attributes("data-light-color")).toBe("true");
    expect(indicators[0].attributes("data-light-color")).toBeUndefined();
    wrapper.unmount();
  });

  it("does not select a disabled item", async () => {
    const Dummy = defineComponent({
      components: {
        ColorSwatchPicker,
        Item: ColorSwatchPicker.Item,
        Swatch: ColorSwatchPicker.Swatch,
      },
      template: `
        <ColorSwatchPicker>
          <Item color="#111111" is-disabled><Swatch /></Item>
          <Item color="#222222"><Swatch /></Item>
        </ColorSwatchPicker>
      `,
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const disabled = wrapper.get('[data-disabled="true"]');
    pointerDown(disabled.element);
    pointerUp(disabled.element);
    await wrapper.vm.$nextTick();
    expect(disabled.attributes("data-selected")).toBeUndefined();
    wrapper.unmount();
  });

  it("accepts parseColor values as defaultValue", () => {
    const wrapper = mountPicker({ defaultValue: parseColor("#D946EF") }, ["#F43F5E", "#D946EF"]);
    const items = wrapper.findAll('[data-slot="color-swatch-picker-item"]');
    expect(items[1].attributes("data-selected")).toBe("true");
    wrapper.unmount();
  });

  it("sets inline background-color and forced-color-adjust on each swatch", () => {
    const wrapper = mountPicker();
    const swatches = wrapper.findAll('[data-slot="color-swatch-picker-swatch"]');
    const expected = ["rgb(244, 63, 94)", "rgb(217, 70, 239)", "rgb(139, 92, 246)"];
    swatches.forEach((swatch, i) => {
      const style = (swatch.element as HTMLElement).style;
      // jsdom may normalize rgb() to rgba()
      expect(style.backgroundColor.replace(/rgba\((\d+),\s*(\d+),\s*(\d+),\s*1\)/, "rgb($1, $2, $3)")).toBe(
        expected[i],
      );
      const fca = style.getPropertyValue("forced-color-adjust") || (style as any).forcedColorAdjust;
      expect(fca).toBe("none");
      expect(style.getPropertyValue("--color-swatch-current")).toBeTruthy();
    });
    wrapper.unmount();
  });

  it("allows caller style to override the default swatch background", () => {
    const Dummy = defineComponent({
      components: {
        ColorSwatchPicker,
        Item: ColorSwatchPicker.Item,
        Swatch: ColorSwatchPicker.Swatch,
      },
      template: `
        <ColorSwatchPicker>
          <Item color="#F43F5E"><Swatch style="background-color: purple" /></Item>
          <Item color="#D946EF"><Swatch :style="{ backgroundColor: 'blue' }" /></Item>
        </ColorSwatchPicker>
      `,
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const swatches = wrapper.findAll('[data-slot="color-swatch-picker-swatch"]');
    expect((swatches[0].element as HTMLElement).style.backgroundColor).toBe("purple");
    expect((swatches[1].element as HTMLElement).style.backgroundColor).toBe("blue");
    // forced-color-adjust default should still be present when not overridden
    const style0 = (swatches[0].element as HTMLElement).style;
    const fca = style0.getPropertyValue("forced-color-adjust") || (style0 as any).forcedColorAdjust;
    expect(fca).toBe("none");
    wrapper.unmount();
  });
});
