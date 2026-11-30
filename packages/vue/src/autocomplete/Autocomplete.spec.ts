import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Input } from "../input";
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
            h(Autocomplete, { selectionMode: "multiple", defaultValue: ["cat", "dog"] }, () => [
              h(Autocomplete.Trigger, () => [h(Autocomplete.Value)]),
              h(Autocomplete.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => [
                  h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                  h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='autocomplete-value']").text()).toBe("Cat, Dog");
    expect(document.querySelector("[data-slot='autocomplete-popover']")).toBeNull();
    wrapper.unmount();
  });

  type AutocompleteValueSlot = {
    defaultChildren: string | number;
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
});
