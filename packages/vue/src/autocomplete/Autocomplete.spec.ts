import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { ListBox } from "../list-box";
import { SearchField } from "../search-field";
import { Tag } from "../tag";
import { TagGroup } from "../tag-group";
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
});
