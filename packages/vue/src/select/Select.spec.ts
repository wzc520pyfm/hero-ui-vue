import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it, vi } from "vitest";
import { FieldError } from "../field-error";
import { Form } from "../form";
import { I18nProvider } from "../i18n";
import { Label } from "../label";
import { ListBox } from "../list-box";
import { Select } from "./index";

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

function DefaultSelect(extra: Record<string, unknown> = {}) {
  return h(Select, extra, () => [
    h(Select.Trigger, () => [h(Select.Value), h(Select.Indicator)]),
    h(Select.Popover, () =>
      h(ListBox, { "aria-label": "Animals" }, () => [
        h(ListBox.Item, { id: "cat" }, () => "Cat"),
        h(ListBox.Item, { id: "dog" }, () => "Dog"),
        h(ListBox.Item, { id: "kangaroo" }, () => "Kangaroo"),
      ]),
    ),
  ]);
}

describe("Select", () => {
  it("renders official classes and selects a single value", async () => {
    const value = ref<string | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultSelect({
              modelValue: value.value,
              "onUpdate:modelValue": (next: string | null) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    const root = wrapper.get("[data-slot='select']");
    expect(root.classes()).toContain("select");
    expect(root.classes()).toContain("select--primary");
    const trigger = wrapper.get("[data-slot='select-trigger']");
    expect(trigger.classes()).toContain("select__trigger");
    expect(wrapper.get("[data-slot='select-value']").attributes("data-placeholder")).toBe("true");
    expect(wrapper.get("[data-slot='select-value']").text()).toBe("Select an item");
    expect(wrapper.get("[data-slot='select-default-indicator']").exists()).toBe(true);

    pointerClick(trigger.element);
    await nextTick();
    await flushPromises();
    const popover = document.querySelector("[data-slot='select-popover']");
    expect(popover).not.toBeNull();
    expect(popover!.className).toContain("select__popover");
    const items = document.querySelectorAll("[data-slot='list-box-item']");
    pointerClick(items[0]);
    await nextTick();
    await flushPromises();
    await nextTick();
    expect(value.value).toBe("cat");
    expect(wrapper.get("[data-slot='select-value']").text()).toBe("Cat");
    expect(wrapper.get("[data-slot='select-value']").attributes("data-placeholder")).toBeUndefined();
    wrapper.unmount();
  });

  it("supports multiple selection without closing", async () => {
    const value = ref<string[]>([]);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultSelect({
              selectionMode: "multiple",
              modelValue: value.value,
              "onUpdate:modelValue": (next: string[]) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(wrapper.get("[data-slot='select-trigger']").element);
    await nextTick();
    await flushPromises();
    const items = document.querySelectorAll("[data-slot='list-box-item']");
    pointerClick(items[0]);
    await nextTick();
    pointerClick(items[1]);
    await nextTick();
    await flushPromises();
    expect(value.value).toEqual(["cat", "dog"]);
    expect(document.querySelector("[data-slot='select-popover']")).not.toBeNull();
    expect(wrapper.get("[data-slot='select-value']").text()).toBe("Cat and Dog");
    wrapper.unmount();
  });

  it("shows the option label while the popover is closed", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Select, { defaultValue: "1" }, () => [
              h(Select.Trigger, () => [h(Select.Value), h(Select.Indicator)]),
              h(Select.Popover, () =>
                h(ListBox, { "aria-label": "Weeks" }, () => [
                  h(ListBox.Item, { id: "1", textValue: "1 week" }, () => "1 week"),
                  h(ListBox.Item, { id: "2", textValue: "2 weeks" }, () => "2 weeks"),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    expect(wrapper.get("[data-slot='select-value']").text()).toBe("1 week");
    expect(document.querySelector("[data-slot='select-popover']")).toBeNull();
    expect(document.querySelector("[data-slot='list-box-item']")).toBeNull();
    wrapper.unmount();
  });

  it("reads a closed value from the option text when textValue is omitted", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Select, { value: "cat" }, () => [
              h(Select.Trigger, () => h(Select.Value)),
              h(Select.Popover, () =>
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
    expect(wrapper.get("[data-slot='select-value']").text()).toBe("Cat");
    wrapper.unmount();
  });

  it("maps render to the as prop and exposes state.selectedItems on Value", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Select,
              { as: "section", "data-custom": "foo", defaultValue: "cat" },
              () => [
                h(Select.Trigger, () => [
                  h(Select.Value, null, (slot: { state: { selectedItems: { key: string }[] }; isPlaceholder: boolean }) =>
                    slot.isPlaceholder ? "empty" : slot.state.selectedItems[0]?.key,
                  ),
                  h(Select.Indicator, { class: "size-3" }, () => h("svg", { "data-testid": "chevron" })),
                ]),
              ],
            );
        },
      }),
    );
    const root = wrapper.get("[data-slot='select']");
    expect(root.element.tagName).toBe("SECTION");
    expect(root.attributes("data-custom")).toBe("foo");
    expect(wrapper.get("[data-slot='select-value']").text()).toBe("cat");
    const indicator = wrapper.get("[data-slot='select-indicator']");
    expect(indicator.classes()).toContain("select__indicator");
    expect(indicator.attributes("data-open")).toBeUndefined();
    expect(indicator.find("[data-testid='chevron']").exists()).toBe(true);
    expect(wrapper.find("[data-slot='select-default-indicator']").exists()).toBe(false);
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
          return () =>
            h(Select, {}, () => [
              h(Select.Trigger, () => [h(Select.Value), h(Select.Indicator)]),
              h(Select.Popover, () =>
                h(ListBox, {}, () => h(ListBox.Item, { id: "cat" }, () => "Cat")),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    const trigger = wrapper.get("[data-slot='select-trigger']").element;
    const indicator = wrapper.get("[data-slot='select-default-indicator']");
    expect(indicator.attributes("data-open")).toBeUndefined();
    pointerClick(trigger);
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='select']").attributes("data-open")).toBe("true");
    expect(indicator.attributes("data-open")).toBeUndefined();
    flushFrame();
    await nextTick();
    expect(indicator.attributes("data-open")).toBeUndefined();
    flushFrame();
    await nextTick();
    expect(indicator.attributes("data-open")).toBe("true");
    pointerClick(trigger);
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='select']").attributes("data-open")).toBeUndefined();
    expect(indicator.attributes("data-open")).toBe("true");
    flushFrame();
    flushFrame();
    await nextTick();
    expect(indicator.attributes("data-open")).toBeUndefined();
    raf.mockRestore();
    caf.mockRestore();
    wrapper.unmount();
  });

  it("keeps defaultOpen indicator data-open on first paint", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Select, { defaultOpen: true }, () => [
              h(Select.Trigger, () => [h(Select.Value), h(Select.Indicator)]),
              h(Select.Popover, () =>
                h(ListBox, {}, () => h(ListBox.Item, { id: "cat" }, () => "Cat")),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='select-default-indicator']").attributes("data-open")).toBe(
      "true",
    );
    wrapper.unmount();
  });

  it("clears the value when ClearButton is pressed", async () => {
    const cleared: string[] = [];
    const value = ref<string | null>("dog");
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Select, {
              modelValue: value.value,
              "onUpdate:modelValue": (next: string | null) => {
                value.value = next;
              },
              onClear: () => cleared.push("cleared"),
            }, () => [
              h(Select.Trigger, () => [
                h(Select.Value),
                h(Select.ClearButton),
                h(Select.Indicator),
              ]),
              h(Select.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => [
                  h(ListBox.Item, { id: "dog" }, () => "Dog"),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='select-clear-button']").exists()).toBe(true);
    const button = wrapper.get("[data-slot='select-clear-button']").element;
    pointerClick(button);
    button.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    await nextTick();
    await flushPromises();
    expect(value.value).toBe(null);
    expect(cleared).toEqual(["cleared"]);
    wrapper.unmount();
  });

  it("shows a required FieldError when the form is submitted empty", async () => {
    const submitted: number[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Form,
              {
                onSubmit: () => submitted.push(1),
              },
              () => [
                h(Select, { isRequired: true, name: "state" }, () => [
                  h(Label, () => "State"),
                  h(Select.Trigger, () => [h(Select.Value), h(Select.Indicator)]),
                  h(FieldError),
                  h(Select.Popover, () =>
                    h(ListBox, { "aria-label": "States" }, () =>
                      h(ListBox.Item, { id: "florida" }, () => "Florida"),
                    ),
                  ),
                ]),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("label").classes()).toContain("label--required");
    await wrapper.get("form").trigger("submit");
    await nextTick();
    expect(submitted).toEqual([]);
    expect(wrapper.get("[data-slot='field-error']").text()).toBe("Please fill out this field.");
    expect(wrapper.get("[data-slot='select']").attributes("data-invalid")).toBe("true");
    wrapper.unmount();
  });

  type SelectValueSlot = {
    defaultChildren: unknown;
    isPlaceholder: boolean;
    selectedItem: unknown;
    selectedItems: unknown[];
    selectedText: string;
    state: { selectedItems: { key: string; textValue: string; value?: unknown }[] };
  };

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

  it("default-renders a selected item's children, calling function children with every flag false", async () => {
    const calls: ValueItemRenderProps[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "en" }, () =>
              h(Select, { selectionMode: "multiple", defaultValue: ["cat"] }, () => [
                h(Select.Trigger, () => h(Select.Value)),
                h(Select.Popover, () =>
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
    expect(wrapper.get("[data-slot='select-value']").text()).toBe("Kitty");
    pointerClick(wrapper.get("[data-slot='select-trigger']").element);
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
    expect(wrapper.get("[data-slot='select-value']").text()).toBe("Kitty");
    expect(document.querySelector("[data-slot='list-box-item']")?.textContent).toBe("Cat (selected)");
    wrapper.unmount();
  });

  it("default-renders a single selection from the item's element children", async () => {
    let selectedText = "";
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Select, { defaultValue: "cat" }, () => [
              h(Select.Trigger, () =>
                h(Select.Value, null, (props: SelectValueSlot) => {
                  selectedText = props.selectedText;
                  return props.defaultChildren;
                }),
              ),
              h(Select.Popover, () =>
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
    const value = wrapper.get("[data-slot='select-value']");
    expect(value.text()).toBe("Kitty");
    expect(value.find("strong").exists()).toBe(true);
    expect(selectedText).toBe("Cat");
    expect(value.attributes("data-placeholder")).toBeUndefined();
    expect(value.element.tagName).toBe("SPAN");
    expect(value.attributes("data-slot")).toBe("select-value");
    wrapper.unmount();
  });

  it("interleaves rendered item children with English list literals", async () => {
    let slot: SelectValueSlot | undefined;
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "en" }, () =>
              h(Select, { selectionMode: "multiple", defaultValue: ["cat", "dog"] }, () => [
                h(Select.Trigger, () =>
                  h(Select.Value, null, (props: SelectValueSlot) => {
                    slot = props;
                    return props.defaultChildren;
                  }),
                ),
                h(Select.Popover, () =>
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
    const value = wrapper.get("[data-slot='select-value']");
    expect(value.element.textContent).toBe("Kitty and Puppy");
    expect(value.findAll("em").map((node) => node.text())).toEqual(["Kitty", "Puppy"]);
    expect(slot?.selectedText).toBe("Cat and Dog");
    expect(slot?.isPlaceholder).toBe(false);
    expect(value.attributes("data-placeholder")).toBeUndefined();
    wrapper.unmount();
  });

  it("keeps empty text values in multiple selectedText", async () => {
    let slot: SelectValueSlot | undefined;
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "en" }, () =>
              h(Select, { selectionMode: "multiple", defaultValue: ["blank", "dog"] }, () => [
                h(Select.Trigger, () =>
                  h(Select.Value, null, (props: SelectValueSlot) => {
                    slot = props;
                    return props.selectedText;
                  }),
                ),
                h(Select.Popover, () =>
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
    wrapper.unmount();
  });

  it("exposes the source item from a dynamic collection through Select.Value render props", async () => {
    const cat = { id: "cat", name: "Cat" };
    let slot: SelectValueSlot | undefined;
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Select, { defaultValue: "cat" }, () => [
              h(Select.Trigger, () =>
                h(Select.Value, null, (props: SelectValueSlot) => {
                  slot = props;
                  return props.defaultChildren;
                }),
              ),
              h(Select.Popover, () =>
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
    const captured: SelectValueSlot[] = [];
    const mountWith = (itemProps: Record<string, unknown>) =>
      mount(
        defineComponent({
          setup() {
            return () =>
              h(Select, { defaultValue: "cat" }, () => [
                h(Select.Trigger, () =>
                  h(Select.Value, null, (props: SelectValueSlot) => {
                    captured.push(props);
                    return props.defaultChildren;
                  }),
                ),
                h(Select.Popover, () =>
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
