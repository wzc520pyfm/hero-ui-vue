import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Accordion } from "./index";

function pointerClick(el: Element) {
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

function item(id: string, label: string, extra: Record<string, unknown> = {}) {
  return h(Accordion.Item, { id, ...extra }, () => [
    h(Accordion.Heading, () =>
      h(Accordion.Trigger, () => [label, h(Accordion.Indicator)]),
    ),
    h(Accordion.Panel, () => h(Accordion.Body, () => `${label} body`)),
  ]);
}

describe("Accordion", () => {
  it("applies official classes, data-slots, and exclusive expansion", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Accordion, { defaultExpandedKeys: ["one"] }, () => [
              item("one", "One"),
              item("two", "Two"),
            ]);
        },
      }),
    );
    const root = wrapper.get("[data-slot='accordion']");
    expect(root.classes()).toContain("accordion");
    expect(wrapper.get("[data-slot='accordion-item']").classes()).toContain("accordion__item");
    expect(wrapper.get("[data-slot='accordion-heading']").classes()).toContain(
      "accordion__heading",
    );
    expect(wrapper.get("[data-slot='accordion-trigger']").classes()).toContain(
      "accordion__trigger",
    );
    expect(wrapper.get("[data-slot='accordion-panel']").classes()).toContain("accordion__panel");
    expect(wrapper.get("[data-slot='accordion-body']").classes()).toContain("accordion__body");
    expect(wrapper.get("[data-slot='accordion-indicator']").classes()).toContain(
      "accordion__indicator",
    );

    const triggers = wrapper.findAll("[data-slot='accordion-trigger']");
    expect(triggers[0].attributes("aria-expanded")).toBe("true");
    expect(triggers[1].attributes("aria-expanded")).toBe("false");
    pointerClick(triggers[1].element);
    await nextTick();
    expect(triggers[0].attributes("aria-expanded")).toBe("false");
    expect(triggers[1].attributes("aria-expanded")).toBe("true");
    expect(wrapper.findAll("[data-slot='accordion-panel']")[1].attributes("data-expanded")).toBe(
      "true",
    );
  });

  it("applies the surface variant and hideSeparator hook", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Accordion, { variant: "surface", hideSeparator: true }, () => [
              item("one", "One"),
            ]);
        },
      }),
    );
    expect(wrapper.get("[data-slot='accordion']").classes()).toContain("accordion--surface");
    expect(wrapper.get("[data-slot='accordion-item']").attributes("data-hide-separator")).toBe(
      "true",
    );
  });

  it("supports allowsMultipleExpanded and v-model:expanded-keys", async () => {
    const Harness = defineComponent({
      setup() {
        const keys = ref(new Set<string | number>(["one"]));
        return () =>
          h(
            Accordion,
            {
              allowsMultipleExpanded: true,
              expandedKeys: keys.value,
              "onUpdate:expandedKeys": (value: Set<string | number>) => {
                keys.value = value;
              },
            },
            () => [item("one", "One"), item("two", "Two")],
          );
      },
    });
    const wrapper = mount(Harness);
    const triggers = wrapper.findAll("[data-slot='accordion-trigger']");
    pointerClick(triggers[1].element);
    await nextTick();
    expect(triggers[0].attributes("aria-expanded")).toBe("true");
    expect(triggers[1].attributes("aria-expanded")).toBe("true");
  });

  it("disables the whole accordion or a single item", async () => {
    const disabledRoot = mount(
      defineComponent({
        setup() {
          return () => h(Accordion, { isDisabled: true }, () => [item("one", "One")]);
        },
      }),
    );
    const trigger = disabledRoot.get("[data-slot='accordion-trigger']");
    expect(trigger.attributes("aria-disabled")).toBe("true");
    pointerClick(trigger.element);
    await nextTick();
    expect(trigger.attributes("aria-expanded")).toBe("false");

    const mixed = mount(
      defineComponent({
        setup() {
          return () =>
            h(Accordion, () => [
              item("one", "Active"),
              item("two", "Disabled", { isDisabled: true }),
            ]);
        },
      }),
    );
    const triggers = mixed.findAll("[data-slot='accordion-trigger']");
    expect(triggers[1].attributes("aria-disabled")).toBe("true");
    pointerClick(triggers[0].element);
    await nextTick();
    expect(triggers[0].attributes("aria-expanded")).toBe("true");
    pointerClick(triggers[1].element);
    await nextTick();
    expect(triggers[1].attributes("aria-expanded")).toBe("false");
  });

  it("supports a custom indicator child", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Accordion, { defaultExpandedKeys: ["one"] }, () =>
              h(Accordion.Item, { id: "one" }, () => [
                h(Accordion.Heading, () =>
                  h(Accordion.Trigger, () => [
                    "One",
                    h(Accordion.Indicator, () => h("span", { class: "custom-caret" }, "v")),
                  ]),
                ),
                h(Accordion.Panel, () => h(Accordion.Body, () => "body")),
              ]),
            );
        },
      }),
    );
    const indicator = wrapper.get("[data-slot='accordion-indicator']");
    expect(indicator.classes()).toContain("custom-caret");
    expect(indicator.attributes("data-expanded")).toBe("true");
    expect(indicator.text()).toBe("v");
  });
});
