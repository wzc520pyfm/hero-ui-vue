import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Description } from "../description";
import { FieldError } from "../field-error";
import { Form } from "../form";
import { Input } from "../input";
import { Label } from "../label";
import { ListBox } from "../list-box";
import { ComboBox, type ComboBoxValidationValue } from "./index";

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

function DefaultCombo(extra: Record<string, unknown> = {}) {
  return h(ComboBox, extra, () => [
    h(ComboBox.InputGroup, () => [h(Input, { "aria-label": "Animal" }), h(ComboBox.Trigger)]),
    h(ComboBox.Popover, () =>
      h(ListBox, { "aria-label": "Animals" }, () => [
        h(ListBox.Item, { id: "cat" }, () => "Cat"),
        h(ListBox.Item, { id: "dog" }, () => "Dog"),
        h(ListBox.Item, { id: "kangaroo" }, () => "Kangaroo"),
      ]),
    ),
  ]);
}

function mountCombo(extra: Record<string, unknown> = {}) {
  return mount(
    defineComponent({
      setup() {
        return () => DefaultCombo(extra);
      },
    }),
    { attachTo: document.body },
  );
}

function popoverOpen(): boolean {
  return document.querySelector("[data-slot='combo-box-popover']") !== null;
}

describe("ComboBox", () => {
  it("maps the official render function to as and fallthrough data-custom", () => {
    const wrapper = mountCombo({ as: "section", "data-custom": "foo", class: "w-[256px]" });
    const root = wrapper.get("[data-slot='combo-box']");
    expect(root.element.tagName).toBe("SECTION");
    expect(root.attributes("data-custom")).toBe("foo");
    expect(root.attributes("as")).toBeUndefined();
    expect(root.classes()).toContain("combo-box");
    expect(root.classes()).toContain("w-[256px]");
    wrapper.unmount();
  });

  it("renders official classes and selects a value into the input", async () => {
    const value = ref<string | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            DefaultCombo({
              modelValue: value.value,
              "onUpdate:modelValue": (next: string | null) => {
                value.value = next;
              },
            });
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='combo-box']").classes()).toContain("combo-box");
    expect(wrapper.get("[data-slot='combo-box-input-group']").classes()).toContain(
      "combo-box__input-group",
    );
    expect(wrapper.get("[data-slot='combo-box-trigger']").classes()).toContain("combo-box__trigger");
    pointerClick(wrapper.get("[data-slot='combo-box-trigger']").element);
    await nextTick();
    await flushPromises();
    const popover = document.querySelector("[data-slot='combo-box-popover']");
    expect(popover).not.toBeNull();
    expect(popover!.className).toContain("combo-box__popover");
    const items = document.querySelectorAll("[data-slot='list-box-item']");
    pointerClick(items[0]);
    await nextTick();
    await flushPromises();
    expect(value.value).toBe("cat");
    expect((wrapper.get("input").element as HTMLInputElement).value).toBe("Cat");
    wrapper.unmount();
  });

  it("filters list items as the input value changes", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => DefaultCombo({ defaultOpen: true });
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const input = wrapper.get("input");
    await input.setValue("kan");
    await nextTick();
    const visible = [...document.querySelectorAll("[data-slot='list-box-item']")].filter(
      (el) => (el as HTMLElement).style.display !== "none" && !el.hasAttribute("hidden"),
    );
    expect(visible).toHaveLength(1);
    expect(visible[0].textContent).toContain("Kangaroo");
    wrapper.unmount();
  });

  it("applies the root variant to the combo box input", async () => {
    const wrapper = mountCombo({ variant: "secondary" });
    const input = wrapper.get("input");
    expect(input.classes()).toEqual(expect.arrayContaining(["input", "input--secondary"]));
    wrapper.unmount();
  });

  it("defaults the combo box input to the primary variant", async () => {
    const wrapper = mountCombo({});
    const input = wrapper.get("input");
    expect(input.classes()).toEqual(expect.arrayContaining(["input", "input--primary"]));
    wrapper.unmount();
  });

  it("does not open when the filtered collection is empty and allowsEmptyCollection is false", async () => {
    const wrapper = mountCombo({ menuTrigger: "input" });
    const input = wrapper.get("input");
    await input.setValue("zzz");
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();
    expect(popoverOpen()).toBe(false);
    wrapper.unmount();
  });

  it("opens when allowsEmptyCollection is true even with an empty filtered collection", async () => {
    const wrapper = mountCombo({ menuTrigger: "input", allowsEmptyCollection: true });
    const input = wrapper.get("input");
    await input.setValue("zzz");
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBe("true");
    expect(popoverOpen()).toBe(true);
    wrapper.unmount();
  });

  it("closes when an open combo box has an empty filtered collection and allowsEmptyCollection is false", async () => {
    const wrapper = mountCombo({ defaultOpen: true, defaultInputValue: "zzz" });
    await nextTick();
    await flushPromises();
    await nextTick();
    await flushPromises();
    // Filtered collection for "zzz" is empty → the open menu must close.
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();
    wrapper.unmount();
  });

  it("keeps an open combo box open when allowsEmptyCollection is true and the filtered collection is empty", async () => {
    const wrapper = mountCombo({ defaultOpen: true, defaultInputValue: "zzz", allowsEmptyCollection: true });
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBe("true");
    expect(popoverOpen()).toBe(true);
    wrapper.unmount();
  });

  it("reopens the full unfiltered list on trigger click after a no-match query (default menuTrigger=focus)", async () => {
    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const wrapper = mountCombo();
    const input = wrapper.get("input");
    await input.setValue("zzz");
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();
    expect(popoverOpen()).toBe(false);

    pointerClick(wrapper.get("[data-slot='combo-box-trigger']").element);
    await nextTick();
    await flushPromises();

    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBe("true");
    expect(popoverOpen()).toBe(true);
    const visible = [...document.querySelectorAll("[data-slot='list-box-item']")].filter(
      (el) => !(el as HTMLElement).hidden && el.getAttribute("aria-hidden") !== "true",
    );
    expect(visible.map((el) => el.textContent)).toEqual(["Cat", "Dog", "Kangaroo"]);
    wrapper.unmount();
  });

  it("reopens the full unfiltered list on refocus after a no-match query (default menuTrigger=focus)", async () => {
    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const wrapper = mountCombo();
    const input = wrapper.get("input");
    await input.setValue("zzz");
    await nextTick();
    await flushPromises();
    expect(popoverOpen()).toBe(false);

    await input.trigger("focus");
    await nextTick();
    await flushPromises();

    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBe("true");
    expect(popoverOpen()).toBe(true);
    expect((input.element as HTMLInputElement).value).toBe("zzz");
    const visible = [...document.querySelectorAll("[data-slot='list-box-item']")].filter(
      (el) => !(el as HTMLElement).hidden && el.getAttribute("aria-hidden") !== "true",
    );
    expect(visible.map((el) => el.textContent)).toEqual(["Cat", "Dog", "Kangaroo"]);
    wrapper.unmount();
  });

  it("opens the full unfiltered list on ArrowDown/ArrowUp with a no-match input and does not auto-close", async () => {
    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const wrapper = mountCombo();
    const input = wrapper.get("input");
    await input.setValue("zzz");
    await nextTick();
    await flushPromises();
    expect(popoverOpen()).toBe(false);

    await input.trigger("keydown", { key: "ArrowDown" });
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBe("true");
    expect(popoverOpen()).toBe(true);
    let visible = [...document.querySelectorAll("[data-slot='list-box-item']")].filter(
      (el) => !(el as HTMLElement).hidden && el.getAttribute("aria-hidden") !== "true",
    );
    expect(visible).toHaveLength(3);

    // Close and try ArrowUp
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await nextTick();
    await flushPromises();

    await input.trigger("keydown", { key: "ArrowUp" });
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBe("true");
    expect(popoverOpen()).toBe(true);
    visible = [...document.querySelectorAll("[data-slot='list-box-item']")].filter(
      (el) => !(el as HTMLElement).hidden && el.getAttribute("aria-hidden") !== "true",
    );
    expect(visible).toHaveLength(3);
    wrapper.unmount();
  });

  it("clears showAllItems on input change after a show-all reopen so an empty filter may close", async () => {
    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const wrapper = mountCombo();
    const input = wrapper.get("input");
    await input.setValue("zzz");
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();
    expect(popoverOpen()).toBe(false);

    pointerClick(wrapper.get("[data-slot='combo-box-trigger']").element);
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBe("true");
    expect(popoverOpen()).toBe(true);
    const popover = document.querySelector("[data-slot='combo-box-popover']");

    // Changing the input clears showAllItems; the empty filter then closes the menu.
    await input.setValue("zzzz");
    for (let i = 0; i < 20; i++) {
      await nextTick();
      await flushPromises();
      if (wrapper.get("[data-slot='combo-box']").attributes("data-open") !== "true") break;
    }
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();
    wrapper.unmount();
    for (let i = 0; i < 20; i++) {
      await nextTick();
      await flushPromises();
      if (!popoverOpen()) break;
    }
    expect(popoverOpen()).toBe(false);
  });

  it("fills the input from the default selected item once its option is mounted", async () => {
    const wrapper = mountCombo({ defaultOpen: true, defaultSelectedKey: "cat" });
    await nextTick();
    await flushPromises();
    expect((wrapper.get("input").element as HTMLInputElement).value).toBe("Cat");
    wrapper.unmount();
  });

  it("reads a closed option label without mounting a listbox on the page", async () => {
    const wrapper = mountCombo({ defaultSelectedKey: "cat" });
    await nextTick();
    await flushPromises();
    expect((wrapper.get("input").element as HTMLInputElement).value).toBe("Cat");
    expect(document.querySelector("[data-slot='combo-box-popover']")).toBeNull();
    expect(document.querySelector("[data-slot='list-box-item']")).toBeNull();
    wrapper.unmount();
  });

  it("reads a closed label from option text when textValue is omitted", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ComboBox, { defaultSelectedKey: "cat" }, () => [
              h(ComboBox.InputGroup, () => [h(Input, { "aria-label": "Animal" })]),
              h(ComboBox.Popover, () =>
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
    expect((wrapper.get("input").element as HTMLInputElement).value).toBe("Cat");
    expect(document.querySelector("[data-slot='list-box-item']")).toBeNull();
    wrapper.unmount();
  });

  it("shows closed multiple labels on ComboBox.Value from the option collection", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ComboBox, { selectionMode: "multiple", defaultValue: ["cat", "dog"] }, () => [
              h(ComboBox.InputGroup, () => [h(Input, { "aria-label": "Animal" }), h(ComboBox.Value)]),
              h(ComboBox.Popover, () =>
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
    expect(wrapper.get("[data-slot='combo-box-value']").text()).toBe("Cat and Dog");
    expect(document.querySelector("[data-slot='combo-box-popover']")).toBeNull();
    wrapper.unmount();
  });

  it("writes the selected key or the input text into the named hidden input", async () => {
    const keyWrapper = mountCombo({ defaultOpen: true, name: "animal", formValue: "key" });
    await nextTick();
    await flushPromises();
    pointerClick(document.querySelectorAll("[data-slot='list-box-item']")[0]!);
    await nextTick();
    await flushPromises();
    const keyInput = keyWrapper.get("input[type='hidden']").element as HTMLInputElement;
    expect(keyInput.name).toBe("animal");
    expect(keyInput.value).toBe("cat");
    keyWrapper.unmount();
    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());

    const textWrapper = mountCombo({ defaultOpen: true, name: "animal-text", formValue: "text" });
    await nextTick();
    await flushPromises();
    pointerClick(document.querySelectorAll("[data-slot='list-box-item']")[0]!);
    await nextTick();
    await flushPromises();
    const textInput = textWrapper.get("input[type='hidden']").element as HTMLInputElement;
    expect(textInput.value).toBe("Cat");
    textWrapper.unmount();
  });

  it("registers with Form and shows FieldError for native required and custom validate", async () => {
    const submitted: number[] = [];
    const seen: ComboBoxValidationValue[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Form, { onSubmit: () => submitted.push(1) }, () => [
              h(
                ComboBox,
                {
                  isRequired: true,
                  name: "animal",
                  defaultValue: "snake",
                  validate: (value: ComboBoxValidationValue) => {
                    seen.push(value);
                    if (value.selectedKey == null) return "Please select an animal";
                    if (value.selectedKey === "snake") return "Snakes are not allowed";
                    return true;
                  },
                },
                () => [
                  h(Label, () => "Favorite Animal"),
                  h(ComboBox.InputGroup, () => [h(Input, { "aria-label": "Animal" }), h(ComboBox.Trigger)]),
                  h(FieldError),
                ],
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("label").classes()).toContain("label--required");
    expect(wrapper.get("input:not([type='hidden'])").attributes("name")).toBeUndefined();
    expect(wrapper.get("input[type='hidden']").attributes("name")).toBe("animal");
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-invalid")).toBeUndefined();
    await wrapper.get("form").trigger("submit");
    await nextTick();
    expect(submitted).toEqual([]);
    expect(seen.at(-1)?.selectedKey).toBe("snake");
    expect(wrapper.get("[data-slot='field-error']").text()).toBe("Snakes are not allowed");
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-invalid")).toBe("true");
    wrapper.unmount();
  });

  it("shows a required FieldError and blocks native submit when the combo box is empty", async () => {
    const submitted: number[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Form, { onSubmit: () => submitted.push(1) }, () => [
              h(ComboBox, { isRequired: true, name: "animal", validationBehavior: "native" }, () => [
                h(Label, () => "Animal"),
                h(ComboBox.InputGroup, () => [h(Input), h(ComboBox.Trigger)]),
                h(FieldError),
              ]),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await wrapper.get("form").trigger("submit");
    await nextTick();
    expect(submitted).toEqual([]);
    expect(wrapper.get("[data-slot='field-error']").text()).toBe("Please fill out this field.");
    expect(wrapper.get("input:not([type='hidden'])").attributes("required")).toBeDefined();
    wrapper.unmount();
  });

  it("shows ARIA validation immediately and still submits", async () => {
    const submitted: number[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Form, { onSubmit: () => submitted.push(1) }, () => [
              h(ComboBox, { isRequired: true, name: "animal-aria", validationBehavior: "aria" }, () => [
                h(Label, () => "Animal (ARIA)"),
                h(ComboBox.InputGroup, () => [h(Input), h(ComboBox.Trigger)]),
                h(FieldError),
              ]),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    expect(wrapper.get("[data-slot='field-error']").text()).toBe("Please fill out this field.");
    expect(wrapper.get("input:not([type='hidden'])").attributes("required")).toBeUndefined();
    expect(wrapper.get("input:not([type='hidden'])").attributes("aria-required")).toBe("true");
    await wrapper.get("form").trigger("submit");
    await nextTick();
    expect(submitted).toEqual([1]);
    wrapper.unmount();
  });

  type ComboBoxValueSlot = {
    defaultChildren: string | number;
    isPlaceholder: boolean;
    selectedItems: unknown[];
    selectedText: string;
    state: {
      selectedItems: { key: string | number; textValue: string; value?: unknown }[];
      selectedItem?: { key: string | number; textValue: string; value?: unknown };
    };
  };

  it("exposes the source item from a dynamic collection through ComboBox.Value render props", async () => {
    const cat = { id: "cat", name: "Cat" };
    let slot: ComboBoxValueSlot | undefined;
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ComboBox, { defaultValue: "cat" }, () => [
              h(ComboBox.InputGroup, () => [
                h(Input, { "aria-label": "Animal" }),
                h(ComboBox.Value, null, (props: ComboBoxValueSlot) => {
                  slot = props;
                  return props.defaultChildren;
                }),
              ]),
              h(ComboBox.Popover, () =>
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
    expect(slot?.selectedItems).toEqual([cat]);
    expect("selectedItem" in (slot ?? {})).toBe(false);
    expect("inputValue" in (slot ?? {})).toBe(false);
    expect(slot?.selectedText).toBe("Cat");
    expect(slot?.state.selectedItems).toEqual([{ key: "cat", textValue: "Cat", value: cat }]);
    expect(slot?.state.selectedItem).toEqual({ key: "cat", textValue: "Cat", value: cat });
    wrapper.unmount();
  });

  it("maps an explicit static value and yields null for a static item without a value", async () => {
    const cat = { label: "Cat" };
    const captured: ComboBoxValueSlot[] = [];
    const mountWith = (itemProps: Record<string, unknown>) =>
      mount(
        defineComponent({
          setup() {
            return () =>
              h(ComboBox, { defaultValue: "cat" }, () => [
                h(ComboBox.InputGroup, () => [
                  h(Input, { "aria-label": "Animal" }),
                  h(ComboBox.Value, null, (props: ComboBoxValueSlot) => {
                    captured.push(props);
                    return props.defaultChildren;
                  }),
                ]),
                h(ComboBox.Popover, () =>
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
    expect(captured[captured.length - 1]?.selectedItems).toEqual([cat]);
    explicit.unmount();

    captured.length = 0;
    const plain = mountWith({ id: "cat" });
    await nextTick();
    await flushPromises();
    await nextTick();
    expect(captured[captured.length - 1]?.selectedItems).toEqual([null]);
    plain.unmount();
  });

  it("formats three selected English items with a list formatter", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ComboBox, { selectionMode: "multiple", defaultValue: ["cat", "dog", "kangaroo"] }, () => [
              h(ComboBox.InputGroup, () => [h(Input, { "aria-label": "Animal" }), h(ComboBox.Value)]),
              h(ComboBox.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => [
                  h(ListBox.Item, { id: "cat", textValue: "Cat" }, () => "Cat"),
                  h(ListBox.Item, { id: "dog", textValue: "Dog" }, () => "Dog"),
                  h(ListBox.Item, { id: "kangaroo", textValue: "Kangaroo" }, () => "Kangaroo"),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    expect(wrapper.get("[data-slot='combo-box-value']").text()).toBe("Cat, Dog, and Kangaroo");
    wrapper.unmount();
  });

  it("treats placeholder as no selected items only, even when selected text is empty", async () => {
    let slot: ComboBoxValueSlot | undefined;
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(ComboBox, { defaultValue: "cat" }, () => [
              h(ComboBox.InputGroup, () => [
                h(Input, { "aria-label": "Animal" }),
                h(ComboBox.Value, { placeholder: "Pick one" }, (props: ComboBoxValueSlot) => {
                  slot = props;
                  return props.defaultChildren;
                }),
              ]),
              h(ComboBox.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => [
                  h(ListBox.Item, { id: "cat", textValue: "" }, () => ""),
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
    const value = wrapper.get("[data-slot='combo-box-value']");
    expect(slot?.isPlaceholder).toBe(false);
    expect(slot?.selectedText).toBe("");
    expect(value.attributes("data-placeholder")).toBeUndefined();
    expect(value.text()).toBe("Pick one");
    wrapper.unmount();
  });

  it("adds the value id to input aria-describedby only when ComboBox.Value is rendered", async () => {
    const withValue = mount(
      defineComponent({
        setup() {
          return () =>
            h(ComboBox, {}, () => [
              h(Label, () => "Animal"),
              h(ComboBox.InputGroup, () => [h(Input), h(ComboBox.Value), h(ComboBox.Trigger)]),
              h(Description, () => "Choose an animal"),
              h(FieldError),
              h(ComboBox.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => [h(ListBox.Item, { id: "cat" }, () => "Cat")]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const valueEl = withValue.get("[data-slot='combo-box-value']");
    const input = withValue.get("input:not([type='hidden'])");
    const valueId = valueEl.attributes("id");
    expect(valueId).toBeTruthy();
    expect(input.attributes("aria-describedby")?.split(/\s+/)).toContain(valueId);
    const descriptionId = withValue.get("[data-slot='description']").attributes("id");
    expect(descriptionId).toBeTruthy();
    expect(input.attributes("aria-describedby")?.split(/\s+/)).toContain(descriptionId);
    withValue.unmount();

    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const withoutValue = mount(
      defineComponent({
        setup() {
          return () =>
            h(ComboBox, {}, () => [
              h(Label, () => "Animal"),
              h(ComboBox.InputGroup, () => [h(Input), h(ComboBox.Trigger)]),
              h(Description, () => "Choose an animal"),
              h(ComboBox.Popover, () =>
                h(ListBox, { "aria-label": "Animals" }, () => [h(ListBox.Item, { id: "cat" }, () => "Cat")]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    await nextTick();
    await flushPromises();
    const inputWithout = withoutValue.get("input:not([type='hidden'])");
    const describedBy = inputWithout.attributes("aria-describedby");
    const descriptionIdWithout = withoutValue.get("[data-slot='description']").attributes("id");
    expect(descriptionIdWithout).toBeTruthy();
    expect(describedBy?.split(/\s+/)).toContain(descriptionIdWithout);
    expect(document.querySelector("[data-slot='combo-box-value']")).toBeNull();
    // No value element rendered, so only the description id should be present.
    expect(describedBy?.split(/\s+/).filter(Boolean)).toEqual([descriptionIdWithout]);
    withoutValue.unmount();
  });

  /**
   * Official `useComboBox` (react-aria 3.53.1): DOM focus stays on the input.
   * The listbox uses virtual focus. `aria-activedescendant` names the active
   * option, `aria-controls` is present only while the menu is open, and
   * arrows / Home / End / Enter are handled from the input.
   */
  it("keeps DOM focus on the input and tracks the active option with aria-activedescendant", async () => {
    const value = ref<string | null>(null);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              ComboBox,
              {
                menuTrigger: "manual",
                modelValue: value.value,
                "onUpdate:modelValue": (next: string | null) => {
                  value.value = next;
                },
              },
              () => [
                h(ComboBox.InputGroup, () => [h(Input, { "aria-label": "Animal" }), h(ComboBox.Trigger)]),
                h(ComboBox.Popover, () =>
                  h(ListBox, { "aria-label": "Animals" }, () => [
                    h(ListBox.Item, { id: "cat" }, () => "Cat"),
                    h(ListBox.Item, { id: "dog" }, () => "Dog"),
                    h(ListBox.Item, { id: "kangaroo" }, () => "Kangaroo"),
                  ]),
                ),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    const input = wrapper.get("input").element as HTMLInputElement;
    expect(input.getAttribute("role")).toBe("combobox");
    expect(input.getAttribute("aria-autocomplete")).toBe("list");
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(input.hasAttribute("aria-controls")).toBe(false);
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    expect(input.getAttribute("autocomplete")).toBe("off");
    expect(input.getAttribute("autocorrect")).toBe("off");
    expect(input.getAttribute("spellcheck")).toBe("false");

    input.focus();
    const down = keydown(input, "ArrowDown");
    await settle();

    const listbox = document.querySelector("[role='listbox']") as HTMLElement;
    const options = [...document.querySelectorAll("[role='option']")] as HTMLElement[];
    expect(document.activeElement).toBe(input);
    expect(listbox).not.toBeNull();
    expect(listbox.hasAttribute("tabindex")).toBe(false);
    expect(options).toHaveLength(3);
    expect(options.every((option) => !option.hasAttribute("tabindex"))).toBe(true);
    expect(input.getAttribute("aria-expanded")).toBe("true");
    expect(input.getAttribute("aria-controls")).toBe(listbox.id);
    expect(input.getAttribute("aria-activedescendant")).toBe(options[0].id);
    expect(down.defaultPrevented).toBe(false);

    const downAgain = keydown(input, "ArrowDown");
    await settle();
    expect(document.activeElement).toBe(input);
    expect(input.getAttribute("aria-activedescendant")).toBe(options[1].id);
    expect(downAgain.defaultPrevented).toBe(true);

    keydown(input, "End");
    await settle();
    expect(document.activeElement).toBe(input);
    expect(input.getAttribute("aria-activedescendant")).toBe(options[2].id);

    keydown(input, "Home");
    await settle();
    expect(input.getAttribute("aria-activedescendant")).toBe(options[0].id);

    keydown(input, "ArrowDown");
    await settle();
    const active = document.getElementById(input.getAttribute("aria-activedescendant") ?? "");
    const returned: string[] = [];
    input.addEventListener("focus", () => returned.push("input"));
    active?.addEventListener("blur", () => returned.push("option"));
    const left = keydown(input, "ArrowLeft");
    await settle();
    expect(left.defaultPrevented).toBe(false);
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    expect(document.activeElement).toBe(input);
    expect(returned).toContain("input");
    expect(returned).toContain("option");

    // Focused key was cleared, so the next ArrowDown starts at getFirstKey().
    keydown(input, "ArrowDown");
    await settle();
    expect(input.getAttribute("aria-activedescendant")).toBe(options[0].id);
    keydown(input, "ArrowDown");
    await settle();
    expect(input.getAttribute("aria-activedescendant")).toBe(options[1].id);
    input.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerType: "mouse" }));
    await settle();
    expect(input.getAttribute("aria-activedescendant")).toBe(options[1].id);

    const enter = keydown(input, "Enter");
    await settle();
    expect(enter.defaultPrevented).toBe(true);
    expect(value.value).toBe("dog");
    expect((input as HTMLInputElement).value).toBe("Dog");
    expect(document.activeElement).toBe(input);
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(input.hasAttribute("aria-controls")).toBe(false);
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    wrapper.unmount();
  });

  it("opens ArrowDown on the first option and ArrowUp on the last, unless a selected key wins", async () => {
    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const up = mountCombo({ menuTrigger: "manual" });
    const upInput = up.get("input").element as HTMLInputElement;
    upInput.focus();
    keydown(upInput, "ArrowUp");
    await settle();
    const upList = document.getElementById(upInput.getAttribute("aria-controls") ?? "");
    const upOptions = [...(upList?.querySelectorAll("[role='option']") ?? [])] as HTMLElement[];
    expect(document.activeElement).toBe(upInput);
    expect(upOptions).toHaveLength(3);
    expect(upInput.getAttribute("aria-activedescendant")).toBe(upOptions[2].id);
    expect(upOptions[2].textContent).toContain("Kangaroo");
    up.unmount();

    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const selected = mountCombo({ menuTrigger: "manual", defaultSelectedKey: "dog" });
    await settle();
    const selectedInput = selected.get("input").element as HTMLInputElement;
    selectedInput.focus();
    keydown(selectedInput, "ArrowDown");
    await settle();
    const selectedList = document.getElementById(selectedInput.getAttribute("aria-controls") ?? "");
    const selectedOptions = [...(selectedList?.querySelectorAll("[role='option']") ?? [])] as HTMLElement[];
    const dog = selectedOptions.find((option) => option.textContent?.includes("Dog"));
    expect(dog).toBeTruthy();
    expect(selectedInput.getAttribute("aria-activedescendant")).toBe(dog!.id);
    expect(selectedInput.getAttribute("aria-activedescendant")).not.toBe(selectedOptions[0]?.id);
    selected.unmount();

    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const focused = mountCombo({ defaultSelectedKey: "dog" });
    await settle();
    const focusedInput = focused.get("input").element as HTMLInputElement;
    focusedInput.focus();
    await settle();
    const focusedList = document.getElementById(focusedInput.getAttribute("aria-controls") ?? "");
    const focusedDog = [...(focusedList?.querySelectorAll("[role='option']") ?? [])].find((option) =>
      option.textContent?.includes("Dog"),
    );
    expect(document.activeElement).toBe(focusedInput);
    expect(focusedInput.getAttribute("aria-activedescendant")).toBe(focusedDog?.id);
    focused.unmount();
  });

  it("clears virtual focus when the input value changes and ignores Arrow keys while read-only", async () => {
    const wrapper = mountCombo({ menuTrigger: "input" });
    const input = wrapper.get("input").element as HTMLInputElement;
    input.focus();
    keydown(input, "ArrowDown");
    await settle();
    expect(input.hasAttribute("aria-activedescendant")).toBe(true);

    await wrapper.get("input").setValue("ka");
    await settle();
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    expect(input.getAttribute("aria-expanded")).toBe("true");
    wrapper.unmount();

    const readOnly = mountCombo({ isReadOnly: true });
    const readOnlyInput = readOnly.get("input").element as HTMLInputElement;
    readOnlyInput.focus();
    keydown(readOnlyInput, "ArrowDown");
    await settle();
    expect(readOnly.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();
    expect(readOnlyInput.hasAttribute("aria-activedescendant")).toBe(false);
    readOnly.unmount();
  });

  it("refocuses the input when VoiceOver fires a second touchend within 500ms", async () => {
    const wrapper = mountCombo({ menuTrigger: "manual" });
    const input = wrapper.get("input").element as HTMLInputElement;
    input.getBoundingClientRect = () =>
      ({
        x: 10,
        y: 20,
        left: 10,
        top: 20,
        width: 100,
        height: 40,
        right: 110,
        bottom: 60,
        toJSON() {
          return {};
        },
      }) as DOMRect;
    input.focus();
    const missed = touchEnd(input, 1, 1, 1_000);
    await settle();
    expect(missed.defaultPrevented).toBe(false);
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();

    const first = touchEnd(input, 60, 40, 2_000);
    await settle();
    expect(first.defaultPrevented).toBe(true);
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBe("true");
    expect(document.activeElement).toBe(input);

    const second = touchEnd(input, 60, 40, 2_200);
    await settle();
    expect(second.defaultPrevented).toBe(true);
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBe("true");
    expect(document.activeElement).toBe(input);
    wrapper.unmount();
  });

  /**
   * Official `useComboBox.test.js`: "should prevent default on Enter if isOpen".
   * `open()` is enough. `commit()` still runs when the menu is closed, without
   * preventDefault.
   */
  it("commits on Enter when the menu is open and nothing is virtually focused", async () => {
    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const opened = mountCombo();
    const openedInput = opened.get("input").element as HTMLInputElement;
    openedInput.focus();
    await settle();
    expect(openedInput.getAttribute("aria-expanded")).toBe("true");
    expect(openedInput.hasAttribute("aria-activedescendant")).toBe(false);
    const openedEnter = keydown(openedInput, "Enter");
    await settle();
    expect(openedEnter.defaultPrevented).toBe(true);
    expect(opened.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();
    expect(openedInput.getAttribute("aria-expanded")).toBe("false");
    expect(openedInput.hasAttribute("aria-controls")).toBe(false);
    expect(openedInput.hasAttribute("aria-activedescendant")).toBe(false);
    expect(openedInput.value).toBe("");
    opened.unmount();

    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const reset = mountCombo({ menuTrigger: "manual", defaultSelectedKey: "cat" });
    await settle();
    const resetInput = reset.get("input").element as HTMLInputElement;
    expect(resetInput.value).toBe("Cat");
    resetInput.focus();
    keydown(resetInput, "ArrowDown");
    await settle();
    expect(resetInput.getAttribute("aria-expanded")).toBe("true");
    expect(resetInput.hasAttribute("aria-activedescendant")).toBe(true);
    // Typing clears virtual focus. "Ca" still matches Cat, so the menu stays open.
    await reset.get("input").setValue("Ca");
    await settle();
    expect(resetInput.value).toBe("Ca");
    keydown(resetInput, "ArrowDown");
    await settle();
    expect(resetInput.hasAttribute("aria-activedescendant")).toBe(true);
    keydown(resetInput, "ArrowLeft");
    await settle();
    expect(resetInput.hasAttribute("aria-activedescendant")).toBe(false);
    expect(resetInput.getAttribute("aria-expanded")).toBe("true");
    const resetEnter = keydown(resetInput, "Enter");
    await settle();
    expect(resetEnter.defaultPrevented).toBe(true);
    expect(resetInput.value).toBe("Cat");
    expect(reset.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();
    expect(resetInput.getAttribute("aria-expanded")).toBe("false");
    expect(resetInput.hasAttribute("aria-controls")).toBe(false);
    expect(resetInput.hasAttribute("aria-activedescendant")).toBe(false);
    reset.unmount();
  });

  it("commits on Enter when the menu is closed without preventing default", async () => {
    const wrapper = mountCombo({
      menuTrigger: "manual",
      defaultSelectedKey: "cat",
      defaultInputValue: "Catz",
    });
    await settle();
    const input = wrapper.get("input").element as HTMLInputElement;
    expect(input.value).toBe("Catz");
    expect(input.getAttribute("aria-expanded")).toBe("false");
    const enter = keydown(input, "Enter");
    await settle();
    expect(enter.defaultPrevented).toBe(false);
    expect(input.value).toBe("Cat");
    expect(wrapper.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();
    expect(input.hasAttribute("aria-controls")).toBe(false);
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    wrapper.unmount();
  });

  it("keeps a custom value on Enter and clears the selection when it does not match", async () => {
    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const keys: (string | null)[] = [];
    const custom = mountCombo({
      allowsCustomValue: true,
      allowsEmptyCollection: true,
      menuTrigger: "manual",
      defaultSelectedKey: "cat",
      "onUpdate:selectedKey": (key: string | null) => {
        keys.push(key);
      },
    });
    await settle();
    const customInput = custom.get("input").element as HTMLInputElement;
    expect(customInput.value).toBe("Cat");
    customInput.focus();
    keydown(customInput, "ArrowDown");
    await settle();
    expect(customInput.getAttribute("aria-expanded")).toBe("true");
    await custom.get("input").setValue("Custom");
    await settle();
    expect(customInput.value).toBe("Custom");
    keydown(customInput, "ArrowLeft");
    await settle();
    expect(customInput.hasAttribute("aria-activedescendant")).toBe(false);
    expect(customInput.getAttribute("aria-expanded")).toBe("true");
    const customEnter = keydown(customInput, "Enter");
    await settle();
    expect(customEnter.defaultPrevented).toBe(true);
    expect(customInput.value).toBe("Custom");
    expect(keys).toContain(null);
    expect(custom.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();
    expect(customInput.hasAttribute("aria-controls")).toBe(false);
    expect(customInput.hasAttribute("aria-activedescendant")).toBe(false);
    custom.unmount();

    document.querySelectorAll("[data-slot='combo-box-popover']").forEach((el) => el.remove());
    const matched: (string | null)[] = [];
    const same = mountCombo({
      allowsCustomValue: true,
      menuTrigger: "manual",
      defaultSelectedKey: "cat",
      "onUpdate:selectedKey": (key: string | null) => {
        matched.push(key);
      },
    });
    await settle();
    const sameInput = same.get("input").element as HTMLInputElement;
    expect(sameInput.value).toBe("Cat");
    sameInput.focus();
    keydown(sameInput, "ArrowDown");
    await settle();
    keydown(sameInput, "ArrowLeft");
    await settle();
    expect(sameInput.hasAttribute("aria-activedescendant")).toBe(false);
    expect(sameInput.getAttribute("aria-expanded")).toBe("true");
    const sameEnter = keydown(sameInput, "Enter");
    await settle();
    expect(sameEnter.defaultPrevented).toBe(true);
    expect(sameInput.value).toBe("Cat");
    expect(matched).not.toContain(null);
    expect(same.get("[data-slot='combo-box']").attributes("data-open")).toBeUndefined();
    same.unmount();
  });
});

function keydown(target: HTMLElement, key: string, init: KeyboardEventInit = {}): KeyboardEvent {
  const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(event);
  return event;
}

async function settle() {
  await nextTick();
  await flushPromises();
  await nextTick();
}

function touchEnd(target: HTMLElement, x: number, y: number, stamp: number): Event {
  const event = new Event("touchend", { bubbles: true, cancelable: true });
  Object.defineProperty(event, "timeStamp", { value: stamp });
  Object.defineProperty(event, "changedTouches", { value: [{ clientX: x, clientY: y }] });
  target.dispatchEvent(event);
  return event;
}
