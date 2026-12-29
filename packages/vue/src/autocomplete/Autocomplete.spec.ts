import { mount, flushPromises } from "@vue/test-utils";
import { setInteractionModality } from "@hero-ui-vue/behavior";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../i18n";
import { Input } from "../input";
import { Label } from "../label";
import { ListBox } from "../list-box";
import { SearchField } from "../search-field";
import { Tag } from "../tag";
import { TagGroup } from "../tag-group";
import { TextField } from "../textfield";
import { Autocomplete } from "./index";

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

function DefaultAutocomplete(extra: Record<string, unknown> = {}) {
  return h(Autocomplete, extra, () => [
    h(Autocomplete.Trigger, () => [
      h(Autocomplete.Value),
      h(Autocomplete.ClearButton),
      h(Autocomplete.Indicator),
    ]),
    h(Autocomplete.Popover, () =>
      h(Autocomplete.Filter, () => [
        h(SearchField, { "aria-label": "Filter" }, () =>
          h(SearchField.Group, () => [h(SearchField.SearchIcon), h(SearchField.Input)]),
        ),
        h(ListBox, { "aria-label": "Animals" }, () => [
          h(ListBox.Item, { id: "cat" }, () => "Cat"),
          h(ListBox.Item, { id: "dog" }, () => "Dog"),
          h(ListBox.Item, { id: "kangaroo" }, () => "Kangaroo"),
        ]),
      ]),
    ),
  ]);
}

describe("Autocomplete", () => {
  it("renders official classes and selects a value", async () => {
    const value = ref<string | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultAutocomplete({
              modelValue: value.value,
              "onUpdate:modelValue": (next: string | null) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='autocomplete']").classes()).toContain("autocomplete");
    expect(wrapper.get("[data-slot='autocomplete']").classes()).toContain("autocomplete--primary");
    expect(wrapper.get("[data-slot='autocomplete-trigger']").classes()).toContain(
      "autocomplete__trigger",
    );
    expect(wrapper.get("[data-slot='autocomplete-value']").text()).toBe("Select an item");
    pointerClick(wrapper.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    const popover = document.querySelector("[data-slot='autocomplete-popover']");
    expect(popover).not.toBeNull();
    expect(document.querySelector("[data-slot='autocomplete-filter']")).not.toBeNull();
    const items = document.querySelectorAll("[data-slot='list-box-item']");
    pointerClick(items[1]);
    await nextTick();
    await flushPromises();
    expect(value.value).toBe("dog");
    expect(wrapper.get("[data-slot='autocomplete-value']").text()).toBe("Dog");
    wrapper.unmount();
  });

  it("wraps the indicator in the indicator button hit area", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultAutocomplete();
        },
      }),
      { attachTo: document.body },
    );
    const button = wrapper.get("[data-slot='autocomplete-indicator-button']");
    expect(button.element.tagName).toBe("BUTTON");
    expect(button.attributes("type")).toBe("button");
    expect(button.classes()).toContain("autocomplete__indicator-button");
    expect(button.find("[data-slot='autocomplete-default-indicator']").exists()).toBe(true);
    expect(button.attributes("data-open")).toBeUndefined();
    expect(button.attributes("aria-haspopup")).toBe("listbox");
    expect(button.attributes("aria-expanded")).toBe("false");
    pointerClick(button.element);
    await nextTick();
    await flushPromises();
    expect(document.querySelector("[data-slot='autocomplete-popover']")).not.toBeNull();
    expect(button.attributes("aria-expanded")).toBe("true");
    wrapper.unmount();
  });

  it("renders the trigger as a non-tabbable group and the indicator button as the single tab stop", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultAutocomplete();
        },
      }),
      { attachTo: document.body },
    );
    const trigger = wrapper.get("[data-slot='autocomplete-trigger']");
    const button = wrapper.get("[data-slot='autocomplete-indicator-button']");
    expect(trigger.attributes("role")).toBe("group");
    expect(trigger.attributes("tabindex")).toBeUndefined();
    expect((trigger.element as HTMLElement).tabIndex).toBe(-1);
    expect(button.element.tagName).toBe("BUTTON");
    expect(button.attributes("tabindex")).toBeUndefined();
    expect((button.element as HTMLButtonElement).tabIndex).toBe(0);
    const clear = wrapper.get("[data-slot='autocomplete-clear-button']");
    expect((clear.element as HTMLButtonElement).tabIndex).toBe(-1);
    const tabbables = [
      ...wrapper.element.querySelectorAll<HTMLElement>(
        "button, [href], input, select, textarea, [tabindex]",
      ),
    ].filter((el) => !el.hasAttribute("disabled") && el.tabIndex >= 0);
    expect(tabbables).toEqual([button.element]);
    button.element.focus();
    expect(document.activeElement).toBe(button.element);
    wrapper.unmount();
  });

  it("gives each Autocomplete instance exactly one Tab stop", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => h("div", [DefaultAutocomplete(), DefaultAutocomplete()]);
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.findAll("[data-slot='autocomplete-trigger']")).toHaveLength(2);
    const buttons = wrapper.findAll("[data-slot='autocomplete-indicator-button']");
    expect(buttons).toHaveLength(2);
    expect(
      [...wrapper.element.querySelectorAll<HTMLElement>("[data-slot='autocomplete-trigger']")].every(
        (trigger) => trigger.getAttribute("tabindex") === null,
      ),
    ).toBe(true);
    const tabbables = [
      ...wrapper.element.querySelectorAll<HTMLElement>(
        "button, [href], input, select, textarea, [tabindex]",
      ),
    ].filter((el) => !el.hasAttribute("disabled") && el.tabIndex >= 0);
    expect(tabbables).toEqual(buttons.map((button) => button.element));
    wrapper.unmount();
  });

  it("associates Label with the focusable indicator button", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, () => [
              h(Label, { id: "animals-label" }, () => "Animals"),
              h(Autocomplete.Trigger, () => [h(Autocomplete.Value), h(Autocomplete.Indicator)]),
              h(Autocomplete.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => [
                  h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    await nextTick();
    const label = wrapper.get("label[for]");
    const button = wrapper.get("[data-slot='autocomplete-indicator-button']");
    expect(label.attributes("for")).toBe(button.attributes("id"));
    expect(button.attributes("aria-labelledby")).toBe("animals-label");
    expect(button.attributes("aria-label")).toBeUndefined();
    expect(wrapper.get("[data-slot='autocomplete-trigger']").attributes("id")).toBeUndefined();
    wrapper.unmount();
  });

  it("does not copy dangling field aria-labelledby ids onto the indicator button", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { defaultValue: "cat", placeholder: "Pick an animal" }, () => [
              h(Label, () => "Animals"),
              h(Autocomplete.Trigger, () => [h(Autocomplete.Value), h(Autocomplete.Indicator)]),
              h(Autocomplete.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => [
                  h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                  h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => [
                    h(Label, () => "Dog label"),
                    h("span", () => "Dog"),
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
    await nextTick();
    const button = wrapper.get("[data-slot='autocomplete-indicator-button']");
    const labelledBy = button.attributes("aria-labelledby");
    if (labelledBy) {
      for (const id of labelledBy.split(/\s+/)) {
        expect(document.getElementById(id)).not.toBeNull();
      }
    }
    expect(labelledBy).toBeUndefined();
    expect(button.attributes("aria-label")).toBe("Cat");
    wrapper.unmount();
  });

  it("toggles the popover with Enter and Space on the focused indicator button", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultAutocomplete();
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get("[data-slot='autocomplete']");
    const button = wrapper.get("[data-slot='autocomplete-indicator-button']").element;
    button.focus();
    const press = (key: string) => {
      button.dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
      );
    };
    press("Enter");
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBe("true");
    expect(button.getAttribute("aria-expanded")).toBe("true");
    press("Enter");
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBeUndefined();
    expect(button.getAttribute("aria-expanded")).toBe("false");
    press(" ");
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBe("true");
    press(" ");
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBeUndefined();
    wrapper.unmount();
  });

  it("keeps ArrowDown, ArrowUp, Escape, Backspace, and Delete behavior on the indicator button", async () => {
    const value = ref<string | null>("dog");
    const cleared = vi.fn();
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Autocomplete,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (next: string | null) => {
                  value.value = next;
                },
                onClear: cleared,
              },
              () => [
                h(Autocomplete.Trigger, () => [
                  h(Autocomplete.Value),
                  h(Autocomplete.ClearButton),
                  h(Autocomplete.Indicator),
                ]),
                h(Autocomplete.Popover, () =>
                  h(ListBox, { "aria-label": "Animals" }, () => [
                    h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                    h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
                  ]),
                ),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get("[data-slot='autocomplete']");
    const button = wrapper.get("[data-slot='autocomplete-indicator-button']").element;
    button.focus();
    const press = (key: string) => {
      button.dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
      );
    };
    press("Backspace");
    await nextTick();
    expect(value.value).toBeNull();
    expect(cleared).toHaveBeenCalledTimes(1);
    expect(root.attributes("data-open")).toBeUndefined();

    value.value = "dog";
    await nextTick();
    press("Delete");
    await nextTick();
    expect(value.value).toBeNull();
    expect(cleared).toHaveBeenCalledTimes(2);

    press("ArrowDown");
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBe("true");
    press("Escape");
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBeUndefined();
    press("ArrowUp");
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBe("true");
    wrapper.unmount();
  });

  it("makes the disabled indicator button non-focusable", async () => {
    const hostDisabled = mount(
      defineComponent({
        setup() {
          return () => DefaultAutocomplete({ isDisabled: true });
        },
      }),
      { attachTo: document.body },
    );
    const hostButton = hostDisabled.get("[data-slot='autocomplete-indicator-button']");
    expect((hostButton.element as HTMLButtonElement).disabled).toBe(true);
    hostButton.element.focus();
    expect(document.activeElement).not.toBe(hostButton.element);
    hostDisabled.unmount();

    const triggerDisabled = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, () => [
              h(Autocomplete.Trigger, { isDisabled: true }, () => [
                h(Autocomplete.Value),
                h(Autocomplete.Indicator),
              ]),
              h(Autocomplete.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => [
                  h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const triggerButton = triggerDisabled.get("[data-slot='autocomplete-indicator-button']");
    expect((triggerButton.element as HTMLButtonElement).disabled).toBe(true);
    triggerButton.element.focus();
    expect(document.activeElement).not.toBe(triggerButton.element);
    triggerDisabled.unmount();
  });

  it("toggles exactly once for pointer clicks on the trigger and indicator button", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultAutocomplete();
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get("[data-slot='autocomplete']");
    const trigger = wrapper.get("[data-slot='autocomplete-trigger']").element;
    const button = wrapper.get("[data-slot='autocomplete-indicator-button']");
    const clickSequence = (el: Element) => {
      pointerClick(el);
      el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail: 1 }));
    };
    clickSequence(trigger);
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBe("true");
    clickSequence(button.element);
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBeUndefined();
    clickSequence(button.element);
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBe("true");
    clickSequence(trigger);
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBeUndefined();
    wrapper.unmount();
  });

  it("keeps custom indicator classes and data attributes on the wrapped indicator", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { defaultOpen: true }, () => [
              h(Autocomplete.Trigger, () => [
                h(Autocomplete.Value),
                h(
                  Autocomplete.Indicator,
                  { class: "custom-indicator", "data-custom": "yes" },
                  () => h("span", { "data-testid": "mark" }, "v"),
                ),
              ]),
              h(Autocomplete.Popover, () => h(Autocomplete.Filter, () => [])),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const button = wrapper.get("[data-slot='autocomplete-indicator-button']");
    expect(button.classes()).not.toContain("custom-indicator");
    expect(button.attributes("data-custom")).toBeUndefined();
    const indicator = wrapper.get("[data-slot='autocomplete-indicator']");
    expect(indicator.classes()).toContain("autocomplete__indicator");
    expect(indicator.classes()).toContain("custom-indicator");
    expect(indicator.attributes("data-custom")).toBe("yes");
    expect(indicator.attributes("data-open")).toBe("true");
    expect(button.element.contains(indicator.element)).toBe(true);
    wrapper.unmount();
  });

  it("defers the indicator data-open attribute by two animation frames", async () => {
    const frames: FrameRequestCallback[] = [];
    let nextHandle = 0;
    const raf = vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      nextHandle += 1;
      frames.push(callback);
      return nextHandle;
    });
    const caf = vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => undefined);
    const flushFrame = () => {
      const batch = frames.splice(0);
      batch.forEach((callback) => callback(performance.now()));
    };
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultAutocomplete();
        },
      }),
      { attachTo: document.body },
    );
    const indicator = wrapper.get("[data-slot='autocomplete-default-indicator']");
    expect(indicator.attributes("data-open")).toBeUndefined();
    pointerClick(wrapper.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='autocomplete']").attributes("data-open")).toBe("true");
    expect(indicator.attributes("data-open")).toBeUndefined();
    flushFrame();
    await nextTick();
    expect(indicator.attributes("data-open")).toBeUndefined();
    flushFrame();
    await nextTick();
    expect(indicator.attributes("data-open")).toBe("true");
    raf.mockRestore();
    caf.mockRestore();
    wrapper.unmount();
  });

  it("filters with Autocomplete.Filter and SearchField", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultAutocomplete({ defaultOpen: true });
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const input = document.querySelector("[data-slot='autocomplete-filter'] input") as HTMLInputElement;
    expect(input).not.toBeNull();
    input.value = "kang";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await nextTick();
    const visible = [...document.querySelectorAll("[data-slot='list-box-item']")].filter(
      (el) => (el as HTMLElement).style.display !== "none" && !el.hasAttribute("hidden"),
    );
    expect(visible).toHaveLength(1);
    expect(visible[0].textContent).toContain("Kangaroo");
    wrapper.unmount();
  });

  it("does not toggle the menu when the press starts on the clear button", async () => {
    const value = ref<string | null>("dog");
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultAutocomplete({
              modelValue: value.value,
              "onUpdate:modelValue": (next: string | null) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    const clear = wrapper.get("[data-slot='autocomplete-clear-button']").element;
    pointerClick(clear);
    clear.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    await nextTick();
    await flushPromises();
    expect(document.querySelector("[data-slot='autocomplete-popover']")).toBeNull();
    expect(value.value).toBeNull();
    wrapper.unmount();
  });

  it("does not toggle the menu when the press starts on a tag remove button", async () => {
    const value = ref<string[]>(["dog"]);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Autocomplete,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (next: string[]) => {
                  value.value = next;
                },
                selectionMode: "multiple",
              },
              () => [
                h(Autocomplete.Trigger, () => [
                  h(Autocomplete.Value, () =>
                    h(TagGroup, { onRemove: () => undefined }, () =>
                      h(TagGroup.List, () => h(Tag, { id: "dog" }, () => "Dog")),
                    ),
                  ),
                  h(Autocomplete.Indicator),
                ]),
                h(Autocomplete.Popover, () =>
                  h(ListBox, { "aria-label": "Animals" }, () =>
                    h(ListBox.Item, { id: "dog" }, () => "Dog"),
                  ),
                ),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    const remove = wrapper.get("[data-slot='tag-remove-button']").element;
    pointerClick(remove);
    await nextTick();
    await flushPromises();
    expect(document.querySelector("[data-slot='autocomplete-popover']")).toBeNull();
    wrapper.unmount();
  });

  it("shows the empty slot when every option is filtered out", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { defaultOpen: true, allowsEmptyCollection: true }, () => [
              h(Autocomplete.Trigger, () => [
                h(Autocomplete.Value),
                h(Autocomplete.Indicator, () => h("span", { "data-testid": "mark" }, "v")),
              ]),
              h(Autocomplete.Popover, () =>
                h(Autocomplete.Filter, { filter: () => false }, () => [
                  h(SearchField, () => h(SearchField.Input)),
                  h(
                    ListBox,
                    {
                      "aria-label": "Animals",
                      renderEmptyState: () => h("div", { class: "empty-state" }, "No results found"),
                    },
                    () => h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                  ),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    expect(document.body.textContent).toContain("No results found");
    const indicator = wrapper.get("[data-slot='autocomplete-indicator']");
    expect(indicator.text()).toContain("v");
    expect(indicator.attributes("data-open")).toBe("true");
    wrapper.unmount();
  });

  it("reads a closed label without mounting the search field", async () => {
    const created: Element[] = [];
    const original = document.createElement.bind(document);
    document.createElement = ((tag: string, options?: ElementCreationOptions) => {
      const el = original(tag, options);
      created.push(el);
      return el;
    }) as typeof document.createElement;
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { defaultValue: "dog" }, () => [
              h(Autocomplete.Trigger, () => [h(Autocomplete.Value), h(Autocomplete.Indicator)]),
              h(Autocomplete.Popover, () =>
                h(Autocomplete.Filter, () => [
                  h(SearchField, { autoFocus: true, name: "search" }, () =>
                    h(SearchField.Group, () => [h(SearchField.SearchIcon), h(SearchField.Input)]),
                  ),
                  h(TextField, { autoFocus: true, name: "text-field" }, () => h(Input, { name: "plain" })),
                  h(Input, { autoFocus: true, name: "bare" }),
                  h(ListBox, { "aria-label": "Animals" }, () => [
                    h(ListBox.Item, { id: "cat" }, () => "Cat"),
                    h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
                  ]),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    try {
      await nextTick();
      await flushPromises();
      expect(wrapper.get("[data-slot='autocomplete-value']").text()).toBe("Dog");
      expect(document.querySelector("[data-slot='autocomplete-popover']")).toBeNull();
      expect(document.querySelector("[data-slot='list-box']")).toBeNull();
      expect(document.querySelector("[data-slot='search-field']")).toBeNull();
      const inputs = created.filter((el): el is HTMLInputElement => el instanceof HTMLInputElement);
      expect(inputs.map((el) => el.getAttribute("name"))).not.toContain("search");
      expect(inputs.map((el) => el.getAttribute("name"))).not.toContain("text-field");
      expect(inputs.map((el) => el.getAttribute("name"))).not.toContain("plain");
      expect(inputs.map((el) => el.getAttribute("name"))).not.toContain("bare");
      expect(inputs.some((el) => el.hasAttribute("autofocus"))).toBe(false);
      expect(document.activeElement).not.toBeInstanceOf(HTMLInputElement);

      pointerClick(wrapper.get("[data-slot='autocomplete-trigger']").element);
      await nextTick();
      await flushPromises();
      const openSearch = document.querySelector(
        "[data-slot='search-field-input']",
      ) as HTMLInputElement | null;
      expect(openSearch).not.toBeNull();
      expect(openSearch?.getAttribute("name")).toBe("search");
    } finally {
      document.createElement = original;
      wrapper.unmount();
    }
  });

  it("reads a closed label from option text when textValue is omitted", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { defaultValue: "cat" }, () => [
              h(Autocomplete.Trigger, () => [h(Autocomplete.Value)]),
              h(Autocomplete.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => [
                  h(ListBox.Item, { id: "cat" }, () => "Cat"),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='autocomplete-value']").text()).toBe("Cat");
    expect(document.querySelector("[data-slot='list-box-item']")).toBeNull();
    wrapper.unmount();
  });

  it("shows closed multiple labels from the option collection", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "en" }, () =>
              h(Autocomplete, { selectionMode: "multiple", defaultValue: ["cat", "dog"] }, () => [
                h(Autocomplete.Trigger, () => [h(Autocomplete.Value)]),
                h(Autocomplete.Popover, () =>
                  h(ListBox, { "aria-label": "Animals" }, () => [
                    h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                    h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
                  ]),
                ),
              ]),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='autocomplete-value']").text()).toBe("Cat and Dog");
    expect(document.querySelector("[data-slot='autocomplete-popover']")).toBeNull();
    wrapper.unmount();
  });

  type AutocompleteValueSlot = {
    defaultChildren: unknown;
    isPlaceholder: boolean;
    selectedItem: unknown;
    selectedItems: unknown[];
    selectedText: string;
    state: { selectedItems: { key: string | number; textValue: string; value?: unknown }[] };
  };

  it("exposes the source item from a dynamic collection through Autocomplete.Value render props", async () => {
    const cat = { id: "cat", name: "Cat" };
    let slot: AutocompleteValueSlot | undefined;
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { defaultValue: "cat" }, () => [
              h(Autocomplete.Trigger, () =>
                h(Autocomplete.Value, null, (props: AutocompleteValueSlot) => {
                  slot = props;
                  return props.defaultChildren;
                }),
              ),
              h(Autocomplete.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () =>
                  h(
                    ListBox.Collection,
                    { items: [cat] },
                    ({ item }: { item: typeof cat }) =>
                      h(ListBox.Item, { id: item.id, textValue: item.name }, () => item.name),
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
    await nextTick();
    expect(slot?.selectedItem).toBe(cat);
    expect(slot?.selectedItems).toEqual([cat]);
    expect(slot?.state.selectedItems[0]?.key).toBe("cat");
    expect(slot?.state.selectedItems[0]?.value).toBe(cat);
    wrapper.unmount();
  });

  it("maps an explicit static value and yields null for a static item without a value", async () => {
    const cat = { label: "Cat" };
    const captured: AutocompleteValueSlot[] = [];
    const mountWith = (itemProps: Record<string, unknown>) =>
      mount(
        defineComponent({
          setup() {
            return () =>
              h(Autocomplete, { defaultValue: "cat" }, () => [
                h(Autocomplete.Trigger, () =>
                  h(Autocomplete.Value, null, (props: AutocompleteValueSlot) => {
                    captured.push(props);
                    return props.defaultChildren;
                  }),
                ),
                h(Autocomplete.Popover, () =>
                  h(ListBox, { "aria-label": "Animals" }, () =>
                    h(ListBox.Item, itemProps, () => "Cat"),
                  ),
                ),
              ]);
          },
        }),
        { attachTo: document.body },
      );

    const explicit = mountWith({ id: "cat", value: cat });
    await nextTick();
    await flushPromises();
    await nextTick();
    const explicitSlot = captured[captured.length - 1];
    expect(explicitSlot?.selectedItem).toBe(cat);
    expect(explicitSlot?.selectedItems).toEqual([cat]);
    explicit.unmount();

    captured.length = 0;
    const plain = mountWith({ id: "cat" });
    await nextTick();
    await flushPromises();
    await nextTick();
    const plainSlot = captured[captured.length - 1];
    expect(plainSlot?.selectedItem).toBeNull();
    expect(plainSlot?.selectedItems).toEqual([null]);
    plain.unmount();
  });

  type ValueItemRenderProps = {
    isHovered: boolean;
    isPressed: boolean;
    isSelected: boolean;
    isFocused: boolean;
    isFocusVisible: boolean;
    isDisabled: boolean;
    selectionMode: string;
    selectionBehavior: string;
  };

  it("uses the placeholder and an empty selectedText when nothing is selected", async () => {
    let slot: AutocompleteValueSlot | undefined;
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { placeholder: "Choose a pet" }, () => [
              h(Autocomplete.Trigger, () =>
                h(Autocomplete.Value, null, (props: AutocompleteValueSlot) => {
                  slot = props;
                  return props.defaultChildren;
                }),
              ),
              h(Autocomplete.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () =>
                  h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                ),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const value = wrapper.get("[data-slot='autocomplete-value']");
    expect(value.element.tagName).toBe("SPAN");
    expect(value.attributes("data-slot")).toBe("autocomplete-value");
    expect(value.attributes("data-placeholder")).toBe("true");
    expect(value.text()).toBe("Choose a pet");
    expect(slot?.isPlaceholder).toBe(true);
    expect(slot?.selectedText).toBe("");
    expect(slot?.selectedItem).toBeNull();
    expect(slot?.selectedItems).toEqual([]);
    wrapper.unmount();
  });

  it("default-renders a selected item's children, calling function children with every flag false", async () => {
    const calls: ValueItemRenderProps[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "en" }, () =>
              h(Autocomplete, { selectionMode: "multiple", defaultValue: ["cat"] }, () => [
                h(Autocomplete.Trigger, () => h(Autocomplete.Value)),
                h(Autocomplete.Popover, () =>
                  h(ListBox, { "aria-label": "Animals" }, () =>
                    h(
                      ListBox.Item,
                      { id: "cat", textValue: "Cat" },
                      (props: ValueItemRenderProps) => {
                        calls.push(props);
                        return props.isSelected ? "Cat (selected)" : "Kitty";
                      },
                    ),
                  ),
                ),
              ]),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    await nextTick();
    expect(wrapper.get("[data-slot='autocomplete-value']").text()).toBe("Kitty");
    pointerClick(wrapper.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    const valueCalls = calls.filter((props) => props.selectionBehavior === "toggle");
    expect(valueCalls.length).toBeGreaterThan(0);
    expect(valueCalls.at(-1)).toMatchObject({
      isHovered: false,
      isPressed: false,
      isSelected: false,
      isFocused: false,
      isFocusVisible: false,
      isDisabled: false,
      selectionMode: "single",
      selectionBehavior: "toggle",
    });
    expect(wrapper.get("[data-slot='autocomplete-value']").text()).toBe("Kitty");
    expect(document.querySelector("[data-slot='list-box-item']")?.textContent).toBe("Cat (selected)");
    wrapper.unmount();
  });

  it("default-renders a single selection from the item's element children", async () => {
    let selectedText = "";
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { defaultValue: "cat" }, () => [
              h(Autocomplete.Trigger, () =>
                h(Autocomplete.Value, null, (props: AutocompleteValueSlot) => {
                  selectedText = props.selectedText;
                  return props.defaultChildren;
                }),
              ),
              h(Autocomplete.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () =>
                  h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => h("strong", "Kitty")),
                ),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    await nextTick();
    const value = wrapper.get("[data-slot='autocomplete-value']");
    expect(value.text()).toBe("Kitty");
    expect(value.find("strong").exists()).toBe(true);
    expect(selectedText).toBe("Cat");
    expect(value.attributes("data-placeholder")).toBeUndefined();
    expect(value.element.tagName).toBe("SPAN");
    expect(value.attributes("data-slot")).toBe("autocomplete-value");
    wrapper.unmount();
  });

  it("interleaves rendered item children with English list literals", async () => {
    let slot: AutocompleteValueSlot | undefined;
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "en" }, () =>
              h(Autocomplete, { selectionMode: "multiple", defaultValue: ["cat", "dog"] }, () => [
                h(Autocomplete.Trigger, () =>
                  h(Autocomplete.Value, null, (props: AutocompleteValueSlot) => {
                    slot = props;
                    return props.defaultChildren;
                  }),
                ),
                h(Autocomplete.Popover, () =>
                  h(ListBox, { "aria-label": "Animals" }, () => [
                    h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => h("em", "Kitty")),
                    h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => h("em", "Puppy")),
                  ]),
                ),
              ]),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    await nextTick();
    const value = wrapper.get("[data-slot='autocomplete-value']");
    expect(value.element.textContent).toBe("Kitty and Puppy");
    expect(value.findAll("em").map((node) => node.text())).toEqual(["Kitty", "Puppy"]);
    expect(slot?.selectedText).toBe("Cat and Dog");
    expect(slot?.isPlaceholder).toBe(false);
    expect(value.attributes("data-placeholder")).toBeUndefined();
    wrapper.unmount();
  });

  it("keeps empty text values in single and multiple selectedText", async () => {
    let singleText = "unset";
    const single = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { defaultValue: "blank" }, () => [
              h(Autocomplete.Trigger, () =>
                h(Autocomplete.Value, null, (props: AutocompleteValueSlot) => {
                  singleText = props.selectedText;
                  return props.defaultChildren;
                }),
              ),
              h(Autocomplete.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () =>
                  h(ListBox.Item, { id: "blank", textValue: "" }, () => h("strong", "Shown")),
                ),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    await nextTick();
    expect(singleText).toBe("");
    expect(single.get("[data-slot='autocomplete-value']").text()).toBe("Shown");
    expect(single.get("[data-slot='autocomplete-value']").attributes("data-placeholder")).toBeUndefined();
    single.unmount();

    let slot: AutocompleteValueSlot | undefined;
    const multiple = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "en" }, () =>
              h(Autocomplete, { selectionMode: "multiple", defaultValue: ["blank", "dog"] }, () => [
                h(Autocomplete.Trigger, () =>
                  h(Autocomplete.Value, null, (props: AutocompleteValueSlot) => {
                    slot = props;
                    return props.selectedText;
                  }),
                ),
                h(Autocomplete.Popover, () =>
                  h(ListBox, { "aria-label": "Animals" }, () => [
                    h(ListBox.Item, { id: "blank", textValue: "" }, () => ""),
                    h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
                  ]),
                ),
              ]),
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    await nextTick();
    expect(slot?.selectedText).toBe(" and Dog");
    expect(slot?.selectedText).not.toBe("Dog");
    expect(slot?.isPlaceholder).toBe(false);
    multiple.unmount();
  });

  /**
   * Official `autocomplete.browser.test.tsx`: keyboard scrolling and selection
   * while keeping virtual focus on the input. DOM focus stays on the search
   * field; the listbox is not tabbable; `aria-activedescendant` names an option.
   */
  it("supports keyboard scrolling and selection while keeping virtual focus on the input", async () => {
    const value = ref<string | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Autocomplete,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (next: string | null) => {
                  value.value = next;
                },
              },
              () => [
                h(Autocomplete.Trigger, () => [h(Autocomplete.Value), h(Autocomplete.Indicator)]),
                h(Autocomplete.Popover, () =>
                  h(Autocomplete.Filter, () => [
                    h(SearchField, { autoFocus: true, "aria-label": "Search" }, () =>
                      h(SearchField.Group, () => [h(SearchField.SearchIcon), h(SearchField.Input)]),
                    ),
                    h(ListBox, { "aria-label": "Animals" }, () => [
                      h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                      h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
                      h(ListBox.Item, { id: "kangaroo", textValue: "Kangaroo" }, () => "Kangaroo"),
                    ]),
                  ]),
                ),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(wrapper.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();

    const input = document.querySelector("[data-slot='search-field-input']") as HTMLInputElement;
    const listbox = document.querySelector("[role='listbox']") as HTMLElement;
    expect(input).not.toBeNull();
    expect(listbox).not.toBeNull();
    expect(document.activeElement).toBe(input);
    expect(listbox.hasAttribute("tabindex")).toBe(false);

    input.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }),
    );
    await nextTick();

    expect(document.activeElement).toBe(input);
    const activeId = input.getAttribute("aria-activedescendant");
    const option = activeId ? document.getElementById(activeId) : null;
    expect(option).not.toBeNull();
    expect(option?.id).toBe(activeId);
    expect(option?.getAttribute("role")).toBe("option");

    input.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }),
    );
    await nextTick();
    await flushPromises();

    expect(value.value).toBe("cat");
    expect(wrapper.get("[data-slot='autocomplete']").attributes("data-open")).toBeUndefined();
    wrapper.unmount();
  });

  it("scrolls the virtually focused option into view without moving DOM focus", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          const animals = Array.from({ length: 40 }, (_, index) => ({
            id: `option-${index}`,
            name: `Animal ${index}`,
          }));
          return () =>
            h(Autocomplete, { defaultOpen: true }, () => [
              h(Autocomplete.Trigger, () => [h(Autocomplete.Value), h(Autocomplete.Indicator)]),
              h(Autocomplete.Popover, () =>
                h(Autocomplete.Filter, () => [
                  h(SearchField, { autoFocus: true, "aria-label": "Search" }, () =>
                    h(SearchField.Group, () => [h(SearchField.SearchIcon), h(SearchField.Input)]),
                  ),
                  h(
                    ListBox,
                    {
                      "aria-label": "Animals",
                      // Official browser fixture uses `max-h-24` (96px) so ArrowDown scrolls.
                      style: { maxHeight: "96px", overflow: "auto" },
                    },
                    () =>
                      animals.map((item) =>
                        h(ListBox.Item, { id: item.id, textValue: item.name, key: item.id }, () => item.name),
                      ),
                  ),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const input = document.querySelector("[data-slot='search-field-input']") as HTMLInputElement;
    const listbox = document.querySelector("[role='listbox']") as HTMLElement;
    // happy-dom does not lay out CSS. Install the metrics a 96px viewport and
    // 40 rows of 40px would report, then let ArrowDown scroll from those.
    const rowHeight = 40;
    const viewport = 96;
    Object.defineProperty(listbox, "clientHeight", { configurable: true, get: () => viewport });
    const options = [...listbox.querySelectorAll<HTMLElement>("[role='option']")];
    options.forEach((option, index) => {
      Object.defineProperty(option, "offsetHeight", { configurable: true, get: () => rowHeight });
      Object.defineProperty(option, "offsetTop", { configurable: true, get: () => index * rowHeight });
    });

    for (let index = 0; index < 15; index += 1) {
      input.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }),
      );
    }
    await nextTick();

    expect(document.activeElement).toBe(input);
    expect(listbox.scrollTop).toBeGreaterThan(0);
    const activeId = input.getAttribute("aria-activedescendant");
    const active = activeId ? document.getElementById(activeId) : null;
    expect(active?.id).toBe(activeId);
    expect(active?.getAttribute("role")).toBe("option");
    wrapper.unmount();
  });

  it("does not select or close on Enter when no option is virtually focused", async () => {
    const value = ref<string | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Autocomplete,
              {
                defaultOpen: true,
                modelValue: value.value,
                "onUpdate:modelValue": (next: string | null) => {
                  value.value = next;
                },
              },
              () => [
                h(Autocomplete.Trigger, () => [h(Autocomplete.Value)]),
                h(Autocomplete.Popover, () =>
                  h(Autocomplete.Filter, () => [
                    h(SearchField, { autoFocus: true, "aria-label": "Search" }, () =>
                      h(SearchField.Input),
                    ),
                    h(ListBox, { "aria-label": "Animals" }, () => [
                      h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                      h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
                    ]),
                  ]),
                ),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const input = document.querySelector("[data-slot='search-field-input']") as HTMLInputElement;
    input.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }),
    );
    await nextTick();
    expect(value.value).toBeNull();
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    expect(wrapper.get("[data-slot='autocomplete']").attributes("data-open")).toBe("true");
    expect(document.querySelector("[role='listbox']")).not.toBeNull();
    wrapper.unmount();
  });

  it("does not move virtual focus for Space, Tab, Ctrl+A, Shift+Home/End, or a composing key", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { defaultOpen: true }, () => [
              h(Autocomplete.Trigger, () => [h(Autocomplete.Value)]),
              h(Autocomplete.Popover, () =>
                h(Autocomplete.Filter, () => [
                  h(SearchField, { autoFocus: true, "aria-label": "Search" }, () =>
                    h(SearchField.Input),
                  ),
                  h(ListBox, { "aria-label": "Animals" }, () => [
                    h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                    h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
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
    const input = document.querySelector("[data-slot='search-field-input']") as HTMLInputElement;
    const keys: KeyboardEventInit[] = [
      { key: " ", bubbles: true, cancelable: true },
      { key: "Tab", bubbles: true, cancelable: true },
      { key: "a", ctrlKey: true, bubbles: true, cancelable: true },
      { key: "Home", shiftKey: true, bubbles: true, cancelable: true },
      { key: "End", shiftKey: true, bubbles: true, cancelable: true },
      { key: "ArrowDown", isComposing: true, bubbles: true, cancelable: true },
    ];
    for (const init of keys) {
      input.dispatchEvent(new KeyboardEvent("keydown", init));
      await nextTick();
      expect(input.hasAttribute("aria-activedescendant")).toBe(false);
      expect(document.activeElement).toBe(input);
    }
    wrapper.unmount();
  });

  it("retargets virtual focus when the visible collection changes, and clears it on backspace, ArrowLeft, and pointer down", async () => {
    setInteractionModality("keyboard");
    const query = ref("");
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { defaultOpen: true }, () => [
              h(Autocomplete.Trigger, () => [h(Autocomplete.Value)]),
              h(Autocomplete.Popover, () =>
                h(
                  Autocomplete.Filter,
                  {
                    inputValue: query.value,
                    "onUpdate:inputValue": (value: string) => {
                      query.value = value;
                    },
                  },
                  () => [
                    h(SearchField, { autoFocus: true, "aria-label": "Search" }, () =>
                      h(SearchField.Input),
                    ),
                    h(ListBox, { "aria-label": "Animals" }, () => [
                      h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                      h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
                      h(ListBox.Item, { id: "kangaroo", textValue: "Kangaroo" }, () => "Kangaroo"),
                    ]),
                  ],
                ),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    try {
      await nextTick();
      await flushPromises();
      const input = document.querySelector("[data-slot='search-field-input']") as HTMLInputElement;
      const field = document.querySelector("[data-slot='search-field']") as HTMLElement;
      expect(field.getAttribute("data-focus-visible")).toBe("true");

      input.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }),
      );
      input.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }),
      );
      await nextTick();
      const dog = [...document.querySelectorAll<HTMLElement>("[role='option']")].find((option) =>
        option.textContent?.includes("Dog"),
      );
      expect(dog).toBeTruthy();
      expect(input.getAttribute("aria-activedescendant")).toBe(dog!.id);
      expect(dog!.getAttribute("data-focused")).toBe("true");
      expect(dog!.getAttribute("data-focus-visible")).toBe("true");
      expect(field.hasAttribute("data-focus-visible")).toBe(false);
      expect(document.activeElement).toBe(input);

      query.value = "kang";
      await nextTick();
      await flushPromises();
      const kangaroo = [...document.querySelectorAll<HTMLElement>("[role='option']")].find(
        (option) => option.textContent?.includes("Kangaroo"),
      );
      expect(kangaroo).toBeTruthy();
      expect(kangaroo!.hidden).toBe(false);
      expect(input.getAttribute("aria-activedescendant")).toBe(kangaroo!.id);
      expect(dog!.hidden).toBe(true);
      expect(input.getAttribute("aria-activedescendant")).not.toBe(dog!.id);

      input.dispatchEvent(
        new InputEvent("beforeinput", {
          bubbles: true,
          cancelable: true,
          inputType: "insertText",
          data: "c",
        }),
      );
      input.value = "c";
      input.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: "c" }));
      await nextTick();
      await flushPromises();
      const cat = [...document.querySelectorAll<HTMLElement>("[role='option']")].find((option) =>
        option.textContent?.includes("Cat"),
      );
      expect(cat).toBeTruthy();
      expect(cat!.hidden).toBe(false);
      expect(input.getAttribute("aria-activedescendant")).toBe(cat!.id);

      input.dispatchEvent(
        new InputEvent("beforeinput", {
          bubbles: true,
          cancelable: true,
          inputType: "deleteContentBackward",
        }),
      );
      input.value = "";
      input.dispatchEvent(
        new InputEvent("input", { bubbles: true, inputType: "deleteContentBackward" }),
      );
      await nextTick();
      expect(input.hasAttribute("aria-activedescendant")).toBe(false);
      expect(cat!.getAttribute("data-focus-visible")).not.toBe("true");

      input.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }),
      );
      await nextTick();
      expect(input.getAttribute("aria-activedescendant")).toBeTruthy();
      input.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true, cancelable: true }),
      );
      await nextTick();
      expect(input.hasAttribute("aria-activedescendant")).toBe(false);
      expect(document.activeElement).toBe(input);
      expect(field.getAttribute("data-focus-visible")).toBe("true");
      expect(
        [...document.querySelectorAll("[role='option']")].some(
          (option) => option.getAttribute("data-focus-visible") === "true",
        ),
      ).toBe(false);

      input.dispatchEvent(
        new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }),
      );
      await nextTick();
      expect(input.hasAttribute("aria-activedescendant")).toBe(true);
      input.dispatchEvent(
        new PointerEvent("pointerdown", {
          bubbles: true,
          button: 0,
          pointerId: 1,
          pointerType: "mouse",
        }),
      );
      await nextTick();
      expect(input.hasAttribute("aria-activedescendant")).toBe(false);
      expect(document.activeElement).toBe(input);
    } finally {
      setInteractionModality("pointer");
      wrapper.unmount();
    }
  });

  it("Escape closes without selecting the virtually focused option", async () => {
    const value = ref<string | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Autocomplete,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (next: string | null) => {
                  value.value = next;
                },
              },
              () => [
                h(Autocomplete.Trigger, () => [h(Autocomplete.Value), h(Autocomplete.Indicator)]),
                h(Autocomplete.Popover, () =>
                  h(Autocomplete.Filter, () => [
                    h(SearchField, { autoFocus: true, "aria-label": "Search" }, () =>
                      h(SearchField.Input),
                    ),
                    h(ListBox, { "aria-label": "Animals" }, () => [
                      h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                      h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
                    ]),
                  ]),
                ),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(wrapper.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    const input = document.querySelector("[data-slot='search-field-input']") as HTMLInputElement;
    input.dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }),
    );
    await nextTick();
    expect(input.hasAttribute("aria-activedescendant")).toBe(true);

    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
    );
    await nextTick();
    expect(value.value).toBeNull();
    expect(wrapper.get("[data-slot='autocomplete']").attributes("data-open")).toBeUndefined();
    wrapper.unmount();
  });

  it("clears non-empty filter text on the first Escape without closing, then closes on an empty Escape", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Autocomplete, { defaultOpen: true }, () => [
              h(Autocomplete.Trigger, () => [h(Autocomplete.Value), h(Autocomplete.Indicator)]),
              h(Autocomplete.Popover, () =>
                h(Autocomplete.Filter, () => [
                  h(SearchField, { autoFocus: true, "aria-label": "Search" }, () =>
                    h(SearchField.Input),
                  ),
                  h(ListBox, { "aria-label": "Animals" }, () => [
                    h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                    h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
                    h(ListBox.Item, { id: "kangaroo", textValue: "Kangaroo" }, () => "Kangaroo"),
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
    const root = wrapper.get("[data-slot='autocomplete']");
    expect(root.attributes("data-open")).toBe("true");
    const input = document.querySelector("[data-slot='search-field-input']") as HTMLInputElement;
    expect(input).not.toBeNull();

    input.value = "kang";
    input.dispatchEvent(
      new InputEvent("input", { bubbles: true, inputType: "insertText", data: "kang" }),
    );
    await nextTick();
    expect(input.value).toBe("kang");

    const first = new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });
    input.dispatchEvent(first);
    await nextTick();
    await flushPromises();
    expect(first.defaultPrevented).toBe(true);
    expect(input.value).toBe("");
    expect(root.attributes("data-open")).toBe("true");

    const second = new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });
    input.dispatchEvent(second);
    await nextTick();
    await flushPromises();
    expect(root.attributes("data-open")).toBeUndefined();
    wrapper.unmount();
  });
});
