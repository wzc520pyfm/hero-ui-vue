import { mount } from "@vue/test-utils";
import { defineComponent, h, ref } from "vue";
import { describe, expect, it } from "vitest";
import { parseColor, type Color } from "../color";
import { ColorSwatch } from "../color-swatch";
import { Description } from "../description";
import { FieldError } from "../field-error";
import { Label } from "../label";
import { ColorField } from "./index";

function anatomy() {
  return [
    h(Label, null, () => "Color"),
    h(ColorField.Group, null, () => [
      h(ColorField.Prefix, null, () => h(ColorSwatch)),
      h(ColorField.Input),
    ]),
    h(Description, null, () => "Pick a hex color"),
  ];
}

describe("ColorField", () => {
  it("renders official anatomy slots and shows the hex value", () => {
    const wrapper = mount(ColorField, {
      props: { defaultValue: "#F43F5E", fullWidth: true },
      slots: { default: anatomy },
      attachTo: document.body,
    });
    const root = wrapper.get('[data-slot="color-field"]');
    expect(root.classes()).toEqual(expect.arrayContaining(["color-field", "color-field--full-width"]));
    expect(wrapper.get('[data-slot="color-input-group"]').classes()).toContain("color-input-group");
    expect(wrapper.get('[data-slot="color-input-group-prefix"]').exists()).toBe(true);
    const input = wrapper.get('[data-slot="color-input-group-input"]');
    expect((input.element as HTMLInputElement).value).toBe("#F43F5E");
    const swatch = wrapper.get('[data-slot="color-swatch"]');
    expect(swatch.attributes("style") ?? "").toContain("--color-swatch-current");
    wrapper.unmount();
  });

  it("commits a typed hex value on change and emits v-model / change", async () => {
    const current = ref<Color | null>(parseColor("#000000"));
    const changes: Array<Color | null> = [];
    const Dummy = defineComponent({
      components: { ColorField, Group: ColorField.Group, Input: ColorField.Input },
      setup() {
        return { current };
      },
      template: `
        <ColorField v-model="current" @change="onChange">
          <Group><Input /></Group>
        </ColorField>
      `,
      methods: {
        onChange(value: Color | null) {
          changes.push(value);
        },
      },
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const input = wrapper.get('[data-slot="color-input-group-input"]');
    await input.setValue("#00FF00");
    await input.trigger("change");
    expect(current.value?.toString("hex")).toBe("#00FF00");
    expect(changes.at(-1)?.toString("hex")).toBe("#00FF00");
    wrapper.unmount();
  });

  it("edits a single channel when channel is set", async () => {
    const current = ref(parseColor("rgb(10, 20, 30)"));
    const Dummy = defineComponent({
      components: { ColorField, Group: ColorField.Group, Input: ColorField.Input },
      setup() {
        return { current };
      },
      template: `
        <ColorField channel="red" color-space="rgb" v-model="current">
          <Group><Input /></Group>
        </ColorField>
      `,
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const input = wrapper.get('[data-slot="color-input-group-input"]');
    expect((input.element as HTMLInputElement).value).toBe("10");
    await input.setValue("200");
    await input.trigger("blur");
    expect(current.value.getChannelValue("red")).toBe(200);
    expect(current.value.getChannelValue("green")).toBe(20);
    wrapper.unmount();
  });

  it("reverts invalid hex input and can run validate", async () => {
    const current = ref(parseColor("#112233"));
    const Dummy = defineComponent({
      components: { ColorField, Group: ColorField.Group, Input: ColorField.Input, FieldError },
      setup() {
        return {
          current,
          validate: (color: Color) => (color.toString("hex") === "#000000" ? "Too dark" : true),
        };
      },
      template: `
        <ColorField v-model="current" :validate="validate">
          <Group><Input /></Group>
          <FieldError />
        </ColorField>
      `,
    });
    const wrapper = mount(Dummy, { attachTo: document.body });
    const input = wrapper.get('[data-slot="color-input-group-input"]');
    await input.setValue("not-a-color");
    await input.trigger("blur");
    expect(current.value.toString("hex")).toBe("#112233");
    expect((input.element as HTMLInputElement).value).toBe("#112233");

    await input.setValue("#000000");
    await input.trigger("blur");
    expect(current.value.toString("hex")).toBe("#000000");
    expect(wrapper.get('[data-slot="color-field"]').attributes("data-invalid")).toBe("true");
    wrapper.unmount();
  });

  it("marks required fields", () => {
    const wrapper = mount(ColorField, {
      props: { isRequired: true, defaultValue: "#ffffff" },
      slots: { default: () => h(ColorField.Group, null, () => h(ColorField.Input)) },
    });
    expect(wrapper.get('[data-slot="color-field"]').attributes("data-required")).toBe("true");
    expect(wrapper.get("input").attributes("required")).toBe("");
    wrapper.unmount();
  });
});
