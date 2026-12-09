import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Tabs } from "./index";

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

function sample(extra: Record<string, unknown> = {}, tabExtra: Record<string, Record<string, unknown>> = {}) {
  return defineComponent({
    setup() {
      return () =>
        h(Tabs, extra, () => [
          h(Tabs.ListContainer, () =>
            h(Tabs.List, { "aria-label": "Options" }, () =>
              ["one", "two", "three"].map((id, index) =>
                h(Tabs.Tab, { id, ...(tabExtra[id] ?? {}) }, () => [
                  index === 0 ? null : h(Tabs.Separator),
                  id,
                  h(Tabs.Indicator),
                ]),
              ),
            ),
          ),
          h(Tabs.Panel, { id: "one" }, () => "Panel one"),
          h(Tabs.Panel, { id: "two" }, () => "Panel two"),
          h(Tabs.Panel, { id: "three" }, () => "Panel three"),
        ]);
    },
  });
}

describe("Tabs", () => {
  it("applies official classes, slots, and selects the first tab", async () => {
    const wrapper = mount(sample());
    await nextTick();
    expect(wrapper.get("[data-slot='tabs']").classes()).toContain("tabs");
    expect(wrapper.get("[data-slot='tabs-list-container']").classes()).toContain(
      "tabs__list-container",
    );
    expect(wrapper.get("[data-slot='tabs-list']").classes()).toContain("tabs__list");
    expect(wrapper.get("[data-slot='tabs-list']").attributes("role")).toBe("tablist");
    expect(wrapper.get("[data-slot='tabs-list']").attributes("aria-label")).toBe("Options");
    const tabs = wrapper.findAll("[data-slot='tabs-tab']");
    expect(tabs[0].classes()).toContain("tabs__tab");
    expect(tabs[0].attributes("aria-selected")).toBe("true");
    expect(tabs[0].attributes("data-selected")).toBe("true");
    expect(wrapper.get("[data-slot='tabs-indicator']").classes()).toContain("tabs__indicator");
    expect(wrapper.get("[data-slot='tabs-separator']").classes()).toContain("tabs__separator");
    expect(wrapper.get("[data-slot='tabs-panel']").classes()).toContain("tabs__panel");
    const panels = wrapper.findAll("[data-slot='tabs-panel']");
    expect(panels).toHaveLength(3);
    expect(panels[0].attributes("hidden")).toBeUndefined();
    expect(panels[0].text()).toBe("Panel one");
    expect(panels[1].attributes("hidden")).toBeDefined();
  });

  it("applies variant, orientation, and align classes", () => {
    const wrapper = mount(
      sample({ variant: "secondary", orientation: "vertical", align: "start" }),
    );
    const root = wrapper.get("[data-slot='tabs']");
    expect(root.classes()).toContain("tabs--secondary");
    expect(root.classes()).toContain("tabs--align-start");
    expect(root.attributes("data-orientation")).toBe("vertical");
    expect(wrapper.get("[data-slot='tabs-list']").attributes("aria-orientation")).toBe("vertical");
  });

  it("changes selection on press and supports v-model:selected-key", async () => {
    const Harness = defineComponent({
      setup() {
        const key = ref<string | number>("two");
        return () =>
          h(
            Tabs,
            {
              selectedKey: key.value,
              "onUpdate:selectedKey": (value: string | number) => {
                key.value = value;
              },
            },
            () => [
              h(Tabs.List, { "aria-label": "Options" }, () =>
                ["one", "two"].map((id) => h(Tabs.Tab, { id }, () => id)),
              ),
              h(Tabs.Panel, { id: "one" }, () => "A"),
              h(Tabs.Panel, { id: "two" }, () => "B"),
            ],
          );
      },
    });
    const wrapper = mount(Harness);
    const tabs = wrapper.findAll("[data-slot='tabs-tab']");
    expect(tabs[1].attributes("aria-selected")).toBe("true");
    const visible = () =>
      wrapper.findAll("[data-slot='tabs-panel']").find((panel) => panel.attributes("hidden") == null);
    expect(visible()?.text()).toBe("B");
    pointerClick(tabs[0].element);
    await nextTick();
    expect(tabs[0].attributes("aria-selected")).toBe("true");
    expect(visible()?.text()).toBe("A");
  });

  it("skips a disabled tab", async () => {
    const wrapper = mount(sample({}, { two: { isDisabled: true } }));
    await nextTick();
    const tabs = wrapper.findAll("[data-slot='tabs-tab']");
    expect(tabs[1].attributes("aria-disabled")).toBe("true");
    pointerClick(tabs[1].element);
    await nextTick();
    expect(tabs[0].attributes("aria-selected")).toBe("true");
    expect(tabs[1].attributes("aria-selected")).toBe("false");
  });

  it("moves selection with arrow keys", async () => {
    const wrapper = mount(sample({ defaultSelectedKey: "one" }));
    await nextTick();
    const list = wrapper.get("[data-slot='tabs-list']");
    list.element.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    await nextTick();
    const tabs = wrapper.findAll("[data-slot='tabs-tab']");
    expect(tabs[1].attributes("aria-selected")).toBe("true");
    list.element.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
    await nextTick();
    expect(tabs[2].attributes("aria-selected")).toBe("true");
    list.element.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
    await nextTick();
    expect(tabs[0].attributes("aria-selected")).toBe("true");
  });

  it("renders Tabs.Indicator only inside the selected tab (Usage, no Separator)", async () => {
    const usage = defineComponent({
      setup() {
        return () =>
          h(Tabs, null, () => [
            h(Tabs.ListContainer, () =>
              h(Tabs.List, { "aria-label": "Options" }, () =>
                ["Overview", "Analytics", "Reports"].map((label) =>
                  h(Tabs.Tab, { id: label }, () => [label, h(Tabs.Indicator)]),
                ),
              ),
            ),
          ]);
      },
    });
    const wrapper = mount(usage);
    await nextTick();
    const tabs = wrapper.findAll("[data-slot='tabs-tab']");
    expect(tabs).toHaveLength(3);
    expect(wrapper.findAll("[data-slot='tabs-separator']")).toHaveLength(0);

    expect(tabs[0].attributes("aria-selected")).toBe("true");
    expect(wrapper.findAll("[data-slot='tabs-indicator']")).toHaveLength(1);
    expect(tabs[0].findAll("[data-slot='tabs-indicator']")).toHaveLength(1);
    expect(tabs[1].findAll("[data-slot='tabs-indicator']")).toHaveLength(0);
    expect(tabs[2].findAll("[data-slot='tabs-indicator']")).toHaveLength(0);

    pointerClick(tabs[1].element);
    await nextTick();
    expect(tabs[1].attributes("aria-selected")).toBe("true");
    expect(tabs[0].attributes("aria-selected")).toBe("false");
    expect(wrapper.findAll("[data-slot='tabs-indicator']")).toHaveLength(1);
    expect(tabs[0].findAll("[data-slot='tabs-indicator']")).toHaveLength(0);
    expect(tabs[1].findAll("[data-slot='tabs-indicator']")).toHaveLength(1);
    expect(tabs[2].findAll("[data-slot='tabs-indicator']")).toHaveLength(0);

    pointerClick(tabs[2].element);
    await nextTick();
    expect(tabs[2].attributes("aria-selected")).toBe("true");
    expect(wrapper.findAll("[data-slot='tabs-indicator']")).toHaveLength(1);
    expect(tabs[2].findAll("[data-slot='tabs-indicator']")).toHaveLength(1);
    expect(tabs[1].findAll("[data-slot='tabs-indicator']")).toHaveLength(0);
  });
});
