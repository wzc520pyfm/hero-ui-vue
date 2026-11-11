import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import { Disclosure } from "./index";
import { DisclosureGroup, useDisclosureGroupNavigation } from "../disclosure-group";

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

const Sample = defineComponent({
  props: {
    isExpanded: { type: Boolean, default: undefined },
    defaultExpanded: { type: Boolean, default: false },
    isDisabled: { type: Boolean, default: false },
  },
  emits: ["update:isExpanded", "expanded-change"],
  setup(props, { emit }) {
    return () =>
      h(
        Disclosure,
        {
          isExpanded: props.isExpanded,
          defaultExpanded: props.defaultExpanded,
          isDisabled: props.isDisabled,
          "onUpdate:isExpanded": (value: boolean) => emit("update:isExpanded", value),
          "onExpanded-change": (value: boolean) => emit("expanded-change", value),
        },
        () => [
          h(Disclosure.Heading, () =>
            h(Disclosure.Trigger, () => ["Details", h(Disclosure.Indicator)]),
          ),
          h(Disclosure.Content, () => h(Disclosure.Body, () => "Hidden body")),
        ],
      );
  },
});

describe("Disclosure", () => {
  it("applies official classes and data-slots", () => {
    const wrapper = mount(Sample);
    expect(wrapper.get("[data-slot='disclosure']").classes()).toContain("disclosure");
    expect(wrapper.get("[data-slot='disclosure-heading']").classes()).toContain(
      "disclosure__heading",
    );
    const trigger = wrapper.get("[data-slot='disclosure-trigger']");
    expect(trigger.classes()).toContain("disclosure__trigger");
    expect(trigger.attributes("aria-expanded")).toBe("false");
    expect(wrapper.get("[data-slot='disclosure-content']").classes()).toContain(
      "disclosure__content",
    );
    expect(wrapper.get("[data-slot='disclosure-content']").attributes("aria-hidden")).toBe("true");
    expect(wrapper.get("[data-slot='disclosure-body']").classes()).toContain("disclosure__body");
    const indicator = wrapper.get("[data-slot='disclosure-indicator']");
    expect(indicator.classes()).toContain("disclosure__indicator");
    expect(indicator.attributes("data-expanded")).toBeUndefined();
  });

  it("toggles expansion and emits Vue model events", async () => {
    const wrapper = mount(Sample);
    const trigger = wrapper.get("[data-slot='disclosure-trigger']");
    pointerClick(trigger.element);
    await nextTick();
    expect(trigger.attributes("aria-expanded")).toBe("true");
    expect(wrapper.get("[data-slot='disclosure-content']").attributes("data-expanded")).toBe(
      "true",
    );
    expect(wrapper.get("[data-slot='disclosure-content']").attributes("aria-hidden")).toBe("false");
    expect(wrapper.get("[data-slot='disclosure-indicator']").attributes("data-expanded")).toBe(
      "true",
    );
    expect(wrapper.emitted("expanded-change")?.[0]).toEqual([true]);
    expect(wrapper.emitted("update:isExpanded")?.[0]).toEqual([true]);
  });

  it("supports v-model:is-expanded", async () => {
    const Harness = defineComponent({
      setup() {
        const open = ref(true);
        return () =>
          h(
            Disclosure,
            {
              isExpanded: open.value,
              "onUpdate:isExpanded": (value: boolean) => {
                open.value = value;
              },
            },
            () => [
              h(Disclosure.Heading, () => h(Disclosure.Trigger, () => "Toggle")),
              h(Disclosure.Content, () => "Body"),
            ],
          );
      },
    });
    const wrapper = mount(Harness);
    const trigger = wrapper.get("[data-slot='disclosure-trigger']");
    expect(trigger.attributes("aria-expanded")).toBe("true");
    pointerClick(trigger.element);
    await nextTick();
    expect(trigger.attributes("aria-expanded")).toBe("false");
  });

  it("does not toggle when disabled", async () => {
    const wrapper = mount(Sample, { props: { isDisabled: true } });
    const trigger = wrapper.get("[data-slot='disclosure-trigger']");
    expect(trigger.attributes("aria-disabled")).toBe("true");
    pointerClick(trigger.element);
    await nextTick();
    expect(trigger.attributes("aria-expanded")).toBe("false");
  });

  it("lets Button slot=trigger inside Heading toggle the panel", async () => {
    const Harness = defineComponent({
      setup() {
        return () =>
          h(Disclosure, () => [
            h(Disclosure.Heading, () =>
              h(Button, { slot: "trigger", variant: "secondary" }, () => "Open"),
            ),
            h(Disclosure.Content, () => "Body"),
          ]);
      },
    });
    const wrapper = mount(Harness);
    const trigger = wrapper.get("button");
    expect(trigger.attributes("data-slot")).toBe("button");
    expect(trigger.attributes("aria-expanded")).toBe("false");
    pointerClick(trigger.element);
    await nextTick();
    expect(trigger.attributes("aria-expanded")).toBe("true");
    expect(wrapper.get("[data-slot='disclosure-content']").attributes("data-expanded")).toBe(
      "true",
    );
  });
});

describe("DisclosureGroup", () => {
  const GroupSample = defineComponent({
    props: {
      allowsMultipleExpanded: { type: Boolean, default: false },
      isDisabled: { type: Boolean, default: false },
    },
    emits: ["update:expandedKeys", "expanded-change"],
    setup(props, { emit }) {
      return () =>
        h(
          DisclosureGroup,
          {
            allowsMultipleExpanded: props.allowsMultipleExpanded,
            isDisabled: props.isDisabled,
            defaultExpandedKeys: ["one"],
            "onUpdate:expandedKeys": (keys: Set<string | number>) =>
              emit("update:expandedKeys", keys),
            "onExpanded-change": (keys: Set<string | number>) => emit("expanded-change", keys),
          },
          () =>
            ["one", "two"].map((id) =>
              h(Disclosure, { id }, () => [
                h(Disclosure.Heading, () => h(Disclosure.Trigger, () => id)),
                h(Disclosure.Content, () => `${id} body`),
              ]),
            ),
        );
    },
  });

  it("applies the official group class and exclusive expansion", async () => {
    const wrapper = mount(GroupSample);
    expect(wrapper.get("[data-slot='disclosure-group']").classes()).toContain("disclosure-group");
    const triggers = wrapper.findAll("[data-slot='disclosure-trigger']");
    expect(triggers[0].attributes("aria-expanded")).toBe("true");
    expect(triggers[1].attributes("aria-expanded")).toBe("false");
    pointerClick(triggers[1].element);
    await nextTick();
    expect(triggers[0].attributes("aria-expanded")).toBe("false");
    expect(triggers[1].attributes("aria-expanded")).toBe("true");
    const keys = wrapper.emitted("expanded-change")?.at(-1)?.[0] as Set<string>;
    expect([...keys]).toEqual(["two"]);
  });

  it("allows multiple items when allowsMultipleExpanded is set", async () => {
    const wrapper = mount(GroupSample, { props: { allowsMultipleExpanded: true } });
    const triggers = wrapper.findAll("[data-slot='disclosure-trigger']");
    pointerClick(triggers[1].element);
    await nextTick();
    expect(triggers[0].attributes("aria-expanded")).toBe("true");
    expect(triggers[1].attributes("aria-expanded")).toBe("true");
  });

  it("disables every item when the group is disabled", async () => {
    const wrapper = mount(GroupSample, { props: { isDisabled: true } });
    const triggers = wrapper.findAll("[data-slot='disclosure-trigger']");
    expect(triggers[0].attributes("aria-disabled")).toBe("true");
    pointerClick(triggers[1].element);
    await nextTick();
    expect(triggers[1].attributes("aria-expanded")).toBe("false");
  });
});

describe("useDisclosureGroupNavigation", () => {
  it("moves exclusive expansion to the next and previous item", () => {
    const keys = ref(new Set<string | number>(["a"]));
    const nav = useDisclosureGroupNavigation({
      expandedKeys: keys,
      itemIds: ["a", "b", "c"],
      onExpandedChange: (next) => {
        keys.value = next;
      },
    });
    expect(nav.currentIndex.value).toBe(0);
    expect(nav.isPrevDisabled.value).toBe(true);
    nav.onNext();
    expect([...keys.value]).toEqual(["b"]);
    expect(nav.isPrevDisabled.value).toBe(false);
    nav.onNext();
    nav.onNext();
    expect([...keys.value]).toEqual(["c"]);
    expect(nav.isNextDisabled.value).toBe(true);
    nav.onPrevious();
    expect([...keys.value]).toEqual(["b"]);
  });
});
