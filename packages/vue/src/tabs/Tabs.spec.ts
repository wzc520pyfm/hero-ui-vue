import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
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

describe("Tabs.Indicator shared-element animation", () => {
  // Tab positions (left, top, width, height) used by the stubbed getBoundingClientRect.
  const tabRects: Record<string, [number, number, number, number]> = {
    one: [0, 0, 80, 32],
    two: [84, 4, 100, 32],
    three: [188, 4, 120, 36],
  };

  function stubIndicatorEnvironment() {
    const originalGetComputedStyle = window.getComputedStyle.bind(window);
    vi.spyOn(window, "getComputedStyle").mockImplementation((el: Element, pseudo?: string | null) => {
      const style = originalGetComputedStyle(el, pseudo);
      if ((el as HTMLElement).getAttribute?.("data-slot") !== "tabs-indicator") return style;
      // Mirror the official CSS: no transition until the root's first frame.
      const transitionProperty =
        (el as HTMLElement).getAttribute("data-animation-ready") === "false"
          ? "none"
          : "translate, width, height";
      return new Proxy(style, {
        get(target, prop) {
          if (prop === "transitionProperty") return transitionProperty;
          const value = Reflect.get(target, prop);
          return typeof value === "function" ? value.bind(target) : value;
        },
      });
    });
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (
      this: HTMLElement,
    ) {
      const tabId = this.closest("[data-slot='tabs-tab']")?.getAttribute("id") ?? "";
      const id = Object.keys(tabRects).find((key) => tabId.endsWith(`-${key}`)) ?? "";
      const [left, top, width, height] = tabRects[id] ?? [0, 0, 0, 0];
      return {
        left,
        top,
        width,
        height,
        right: left + width,
        bottom: top + height,
        x: left,
        y: top,
        toJSON() {},
      } as DOMRect;
    });
  }

  function animatedSample(ids: string[]) {
    return defineComponent({
      setup() {
        return () =>
          h(Tabs, null, () =>
            h(Tabs.List, { "aria-label": "Options" }, () =>
              ids.map((id) => h(Tabs.Tab, { id }, () => [id, h(Tabs.Indicator)])),
            ),
          );
      },
    });
  }

  async function flushAnimationFrame() {
    vi.advanceTimersToNextFrame();
    await nextTick();
  }

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("slides the newly selected indicator from the previous indicator and restores it next frame", async () => {
    vi.useFakeTimers();
    stubIndicatorEnvironment();
    const wrapper = mount(animatedSample(["one", "two", "three"]), { attachTo: document.body });
    await nextTick();
    await flushAnimationFrame();

    // Initial mount: no previous indicator, so no inline translate.
    const initial = wrapper.get("[data-slot='tabs-indicator']").element as HTMLElement;
    expect(initial.getAttribute("data-animation-ready")).toBe("true");
    expect(initial.style.translate).toBeFalsy();

    const tabs = wrapper.findAll("[data-slot='tabs-tab']");

    // one -> three (new tab is after the old tab)
    pointerClick(tabs[2].element);
    await nextTick();
    let indicators = wrapper.findAll("[data-slot='tabs-indicator']");
    expect(indicators).toHaveLength(1);
    expect(tabs[2].findAll("[data-slot='tabs-indicator']")).toHaveLength(1);
    let indicator = indicators[0].element as HTMLElement;
    expect(indicator).not.toBe(initial);
    // delta = previous rect (one) - current rect (three)
    expect(indicator.style.translate).toBe(
      `${tabRects.one[0] - tabRects.three[0]}px ${tabRects.one[1] - tabRects.three[1]}px`,
    );

    await flushAnimationFrame();
    expect(indicator.style.translate).toBeFalsy();

    // three -> one (old tab is after the new tab)
    pointerClick(tabs[0].element);
    await nextTick();
    indicators = wrapper.findAll("[data-slot='tabs-indicator']");
    expect(indicators).toHaveLength(1);
    expect(tabs[0].findAll("[data-slot='tabs-indicator']")).toHaveLength(1);
    indicator = indicators[0].element as HTMLElement;
    expect(indicator.style.translate).toBe(
      `${tabRects.three[0] - tabRects.one[0]}px ${tabRects.three[1] - tabRects.one[1]}px`,
    );

    await flushAnimationFrame();
    expect(indicator.style.translate).toBeFalsy();
    wrapper.unmount();
  });

  it("does not animate before the root is animation-ready", async () => {
    vi.useFakeTimers();
    stubIndicatorEnvironment();
    const wrapper = mount(animatedSample(["one", "two", "three"]), { attachTo: document.body });
    await nextTick();
    const tabs = wrapper.findAll("[data-slot='tabs-tab']");
    expect(
      wrapper.get("[data-slot='tabs-indicator']").attributes("data-animation-ready"),
    ).toBe("false");

    pointerClick(tabs[1].element);
    await nextTick();
    const indicator = wrapper.get("[data-slot='tabs-indicator']").element as HTMLElement;
    expect(tabs[1].findAll("[data-slot='tabs-indicator']")).toHaveLength(1);
    expect(indicator.style.translate).toBeFalsy();
    wrapper.unmount();
  });
});
