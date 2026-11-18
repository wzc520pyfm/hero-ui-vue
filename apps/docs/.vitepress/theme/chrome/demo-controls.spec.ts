import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import BasicButton from "../../components/demos/button/Basic.vue";
import { applyPropsToSource, getChangedProps, getInitialControlValues, setControlValue } from "./demo-controls";
import { demoControlCatalog } from "./demo-control-catalog";

const source = `<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
</script>
<template>
  <Button @press="() => console.log('Button pressed')">Click me</Button>
</template>
`;

describe("demo controls", () => {
  it("prints only props that differ from the default", () => {
    const controls = demoControlCatalog["button/Basic"];
    const initial = getInitialControlValues(controls);
    expect(getChangedProps(controls, initial)).toEqual({});
    const next = setControlValue(controls, initial, "variant", "secondary");
    expect(getChangedProps(controls, next)).toEqual({ variant: "secondary" });
    expect(applyPropsToSource(source, getChangedProps(controls, next))).toContain('variant="secondary"');
  });

  it("replaces an existing binding and keeps the other swatches in sync", () => {
    const swatches = `<template>
  <div>
    <ColorSwatch color="#0485F7" size="md" />
    <ColorSwatch color="#EF4444" />
  </div>
</template>`;
    const next = applyPropsToSource(swatches, { size: "lg" });
    expect(next.match(/size="lg"/g)).toHaveLength(2);
    expect(next).not.toContain('size="md"');
  });

  it("falls through a changed variant onto the button demo", () => {
    const wrapper = mount(BasicButton, { attrs: { variant: "secondary" } });
    expect(wrapper.get("button").classes()).toContain("button--secondary");
  });

  it("moves a color channel off an axis the other control already uses", () => {
    const controls = demoControlCatalog["color-area/Basic"];
    const initial = getInitialControlValues(controls);
    const withX = setControlValue(controls, initial, "xChannel", "red");
    const next = setControlValue(controls, withX, "yChannel", "red");
    expect(next.yChannel).toBe("red");
    expect(next.xChannel).not.toBe("red");
  });
});
