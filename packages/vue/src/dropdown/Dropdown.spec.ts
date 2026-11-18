import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Button } from "../button";
import { Dropdown } from "./index";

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

describe("Dropdown", () => {
  it("renders official classes, opens, and emits action", async () => {
    const actions: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Dropdown, () => [
              h(Dropdown.Trigger, () => h(Button, () => "Actions")),
              h(Dropdown.Popover, () =>
                h(
                  Dropdown.Menu,
                  {
                    onAction: (key: string) => actions.push(String(key)),
                  },
                  () => [
                    h(Dropdown.Item, { id: "new" }, () => "New file"),
                    h(Dropdown.Item, { id: "open" }, () => "Open"),
                  ],
                ),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='dropdown']").classes()).toContain("dropdown");
    expect(wrapper.get("[data-slot='dropdown-trigger']").classes()).toContain("dropdown__trigger");
    pointerClick(wrapper.get("[data-slot='dropdown-trigger']").element);
    await nextTick();
    await flushPromises();
    const popover = document.querySelector("[data-slot='dropdown-popover']");
    expect(popover).not.toBeNull();
    expect(popover!.className).toContain("dropdown__popover");
    expect(document.querySelector("[data-slot='dropdown-menu']")!.className).toContain(
      "dropdown__menu",
    );
    const item = document.querySelector("[data-slot='menu-item']") as HTMLElement;
    expect(item.className).toContain("menu-item");
    pointerClick(item);
    await nextTick();
    await flushPromises();
    expect(actions).toEqual(["new"]);
    wrapper.unmount();
  });

  it("opens from a press on the inner Button, not a second toggle", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Dropdown, () => [
              h(Dropdown.Trigger, () => h(Button, { variant: "secondary" }, () => "Actions")),
              h(Dropdown.Popover, () =>
                h(Dropdown.Menu, () => h(Dropdown.Item, { id: "new" }, () => "New file")),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const button = wrapper.get("button");
    expect(button.attributes("aria-haspopup")).toBe("menu");
    expect(button.attributes("aria-expanded")).toBe("false");
    expect(wrapper.get("[data-slot='dropdown-trigger']").attributes("style")).toContain("display: contents");
    pointerClick(button.element);
    await nextTick();
    await flushPromises();
    expect(document.querySelector("[data-slot='dropdown-popover']")).not.toBeNull();
    expect(button.attributes("aria-expanded")).toBe("true");
    wrapper.unmount();
  });

  it("supports single selection on the menu", async () => {
    const keys = ref(new Set<string>());
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Dropdown, { defaultOpen: true }, () => [
              h(Dropdown.Trigger, () => h(Button, () => "Font")),
              h(Dropdown.Popover, () =>
                h(
                  Dropdown.Menu,
                  {
                    selectionMode: "single",
                    selectedKeys: keys.value,
                    "onUpdate:selectedKeys": (value: Set<string>) => {
                      keys.value = value as Set<string>;
                    },
                  },
                  () => [
                    h(Dropdown.Item, { id: "sans" }, () => [
                      "Sans Serif",
                      h(Dropdown.ItemIndicator),
                    ]),
                    h(Dropdown.Item, { id: "serif" }, () => [
                      "Serif",
                      h(Dropdown.ItemIndicator),
                    ]),
                  ],
                ),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const items = document.querySelectorAll("[data-slot='menu-item']");
    pointerClick(items[1]);
    await nextTick();
    await flushPromises();
    expect(keys.value.has("serif")).toBe(true);
    wrapper.unmount();
  });


  it("defaults popover placement to official bottom and emits CSS-required menu attrs", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Dropdown, { defaultOpen: true }, () => [
              h(Dropdown.Trigger, () => h(Button, () => "Actions")),
              h(Dropdown.Popover, () =>
                h(Dropdown.Menu, { "aria-label": "Actions", selectionMode: "multiple" }, () => [
                  h(Dropdown.Item, { id: "copy", textValue: "Copy" }, () => "Copy"),
                  h(Dropdown.SubmenuTrigger, () => [
                    h(Dropdown.Item, { id: "share", textValue: "Share" }, () => [
                      "Share",
                      h(Dropdown.SubmenuIndicator),
                    ]),
                    h(Dropdown.Popover, () =>
                      h(Dropdown.Menu, { "aria-label": "Share" }, () => [
                        h(Dropdown.Item, { id: "mail", textValue: "Mail" }, () => "Mail"),
                      ]),
                    ),
                  ]),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const popover = document.querySelector("[data-slot='dropdown-popover']");
    expect(popover?.getAttribute("data-placement")).toBe("bottom");
    const menu = document.querySelector("[data-slot='dropdown-menu']");
    expect(menu?.getAttribute("data-selection-mode")).toBe("multiple");
    const share = [...document.querySelectorAll("[data-slot='menu-item']")].find((item) =>
      item.textContent?.includes("Share"),
    );
    expect(share?.getAttribute("data-has-submenu")).toBe("true");
    expect(share?.getAttribute("data-selection-mode")).toBe("multiple");
    wrapper.unmount();
  });

  it("keeps section selection independent of the menu and stays open", async () => {
    const textStyles = ref(new Set(["bold"]));
    const alignment = ref(new Set(["left"]));
    const actions: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Dropdown, { defaultOpen: true }, () => [
              h(Dropdown.Trigger, () => h(Button, () => "Styles")),
              h(Dropdown.Popover, () =>
                h(
                  Dropdown.Menu,
                  {
                    onAction: (key: string) => actions.push(String(key)),
                  },
                  () => [
                    h(Dropdown.Item, { id: "cut", textValue: "Cut" }, () => "Cut"),
                    h(
                      Dropdown.Section,
                      {
                        selectionMode: "multiple",
                        selectedKeys: textStyles.value,
                        "onUpdate:selectedKeys": (keys: Set<string>) => {
                          textStyles.value = keys;
                        },
                      },
                      () => [
                        h(Dropdown.Item, { id: "bold", textValue: "Bold" }, () => [
                          h(Dropdown.ItemIndicator, null, ({ isSelected }: { isSelected: boolean }) =>
                            isSelected ? "checked" : "",
                          ),
                          "Bold",
                        ]),
                        h(Dropdown.Item, { id: "italic", textValue: "Italic" }, () => "Italic"),
                      ],
                    ),
                    h(
                      Dropdown.Section,
                      {
                        selectionMode: "single",
                        selectedKeys: alignment.value,
                        "onUpdate:selectedKeys": (keys: Set<string>) => {
                          alignment.value = keys;
                        },
                      },
                      () => [
                        h(Dropdown.Item, { id: "left", textValue: "Left" }, () => [
                          h(Dropdown.ItemIndicator, { type: "dot" }),
                          "Left",
                        ]),
                        h(Dropdown.Item, { id: "center", textValue: "Center" }, () => "Center"),
                      ],
                    ),
                  ],
                ),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const item = (label: string) =>
      [...document.querySelectorAll("[data-slot='menu-item']")].find((node) =>
        node.textContent?.includes(label),
      ) as HTMLElement;
    expect(item("Bold").getAttribute("data-selected")).toBe("true");
    expect(item("Bold").textContent).toContain("checked");
    expect(item("Left").getAttribute("data-selected")).toBe("true");
    pointerClick(item("Italic"));
    await nextTick();
    await flushPromises();
    expect([...textStyles.value]).toEqual(["bold", "italic"]);
    expect([...alignment.value]).toEqual(["left"]);
    expect(document.querySelector("[data-slot='dropdown-popover']")).not.toBeNull();
    pointerClick(item("Center"));
    await nextTick();
    await flushPromises();
    expect([...alignment.value]).toEqual(["center"]);
    expect([...textStyles.value]).toEqual(["bold", "italic"]);
    expect(actions).toEqual(["italic", "center"]);
    const trigger = wrapper.get("[data-slot='dropdown-trigger']");
    expect(trigger.attributes("role")).toBeUndefined();
    wrapper.unmount();

    const custom = mount(
      defineComponent({
        setup() {
          return () =>
            h(Dropdown, () => [
              h(Dropdown.Trigger, { class: "rounded-full" }, () => h("span", () => "JD")),
            ]);
        },
      }),
    );
    const customTrigger = custom.get("[data-slot='dropdown-trigger']");
    expect(customTrigger.attributes("role")).toBe("button");
    expect(customTrigger.attributes("tabindex")).toBe("0");
    expect(customTrigger.classes()).toContain("rounded-full");
    custom.unmount();
  });

  it("renders a custom submenu indicator as a child, not the default chevron", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Dropdown, { defaultOpen: true }, () => [
              h(Dropdown.Trigger, () => h(Button, () => "Share")),
              h(Dropdown.Popover, () =>
                h(Dropdown.Menu, () =>
                  h(Dropdown.SubmenuTrigger, () =>
                    h(Dropdown.Item, { id: "more", textValue: "More" }, () => [
                      "More",
                      h(Dropdown.SubmenuIndicator, () => h("svg", { "data-testid": "arrow" })),
                    ]),
                  ),
                ),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const indicator = document.querySelector("[data-slot='submenu-indicator']");
    expect(indicator?.querySelector("[data-testid='arrow']")).not.toBeNull();
    expect(indicator?.querySelector("[data-slot='submenu-indicator-icon']")).toBeNull();
    wrapper.unmount();
  });
});
