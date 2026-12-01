import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { SearchField } from "./index";

describe("SearchField", () => {
  it("renders official slots and data-empty, and clears / submits", async () => {
    const value = ref("query");
    const cleared: string[] = [];
    const submitted: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              SearchField,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (v: string) => {
                  value.value = v;
                },
                onClear: () => cleared.push("clear"),
                onSubmit: (v: string) => submitted.push(v),
                variant: "secondary",
              },
              () => [
                h(SearchField.Group, () => [
                  h(SearchField.SearchIcon),
                  h(SearchField.Input, { placeholder: "Search" }),
                  h(SearchField.ClearButton),
                ]),
              ],
            );
        },
      }),
    );
    const root = wrapper.get("[data-slot='search-field']");
    expect(root.classes()).toEqual(expect.arrayContaining(["search-field", "search-field--secondary"]));
    expect(root.attributes("data-empty")).toBeUndefined();
    expect(wrapper.get("[data-slot='search-field-input']").attributes("type")).toBe("search");
    expect(wrapper.get("[data-slot='search-field-search-icon']").exists()).toBe(true);
    const input = wrapper.get("input");
    await input.trigger("keydown", { key: "Enter" });
    expect(submitted).toEqual(["query"]);

    const btn = wrapper.get("[data-slot='search-field-clear-button']");
    btn.element.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1 }));
    btn.element.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1 }));
    await nextTick();
    expect(value.value).toBe("");
    expect(cleared).toEqual(["clear"]);
  });

  it("does not clear or prevent default on Escape when empty", async () => {
    const cleared: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              SearchField,
              { modelValue: "", onClear: () => cleared.push("clear") },
              () => h(SearchField.Input),
            );
        },
      }),
    );
    const input = wrapper.get("input");
    const event = new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });
    input.element.dispatchEvent(event);
    await nextTick();
    expect(event.defaultPrevented).toBe(false);
    expect(cleared).toEqual([]);
  });

  it("clears a non-empty value on Escape, prevents default, and only clears once", async () => {
    const value = ref("query");
    const cleared: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              SearchField,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (next: string) => {
                  value.value = next;
                },
                onClear: () => cleared.push("clear"),
              },
              () => h(SearchField.Input),
            );
        },
      }),
    );
    const input = wrapper.get("input");
    const first = new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });
    input.element.dispatchEvent(first);
    await nextTick();
    expect(value.value).toBe("");
    expect(first.defaultPrevented).toBe(true);
    expect(cleared).toEqual(["clear"]);

    const second = new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });
    input.element.dispatchEvent(second);
    await nextTick();
    expect(second.defaultPrevented).toBe(false);
    expect(cleared).toEqual(["clear"]);
  });

  it("does not clear on Escape when disabled or readOnly", async () => {
    for (const flags of [{ isDisabled: true }, { isReadOnly: true }]) {
      const cleared: string[] = [];
      const wrapper = mount(
        defineComponent({
          setup() {
            return () =>
              h(
                SearchField,
                {
                  modelValue: "query",
                  ...flags,
                  onClear: () => cleared.push("clear"),
                },
                () => h(SearchField.Input),
              );
          },
        }),
      );
      const input = wrapper.get("input");
      const event = new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true,
      });
      input.element.dispatchEvent(event);
      await nextTick();
      expect(event.defaultPrevented).toBe(false);
      expect(cleared).toEqual([]);
      wrapper.unmount();
    }
  });

  it("clears when the state is empty but the input DOM still has a value", async () => {
    const cleared: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              SearchField,
              { modelValue: "", onClear: () => cleared.push("clear") },
              () => h(SearchField.Input),
            );
        },
      }),
    );
    const input = wrapper.get("input");
    (input.element as HTMLInputElement).value = "stale";
    const event = new KeyboardEvent("keydown", {
      key: "Escape",
      bubbles: true,
      cancelable: true,
    });
    input.element.dispatchEvent(event);
    await nextTick();
    expect(event.defaultPrevented).toBe(true);
    expect(cleared).toEqual(["clear"]);
  });

  it("still calls user onKeydown for empty Escape and disabled Escape", async () => {
    const emptyCalls: KeyboardEvent[] = [];
    const emptyWrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(SearchField, { modelValue: "" }, () =>
              h(SearchField.Input, {
                onKeydown: (event: KeyboardEvent) => emptyCalls.push(event),
              }),
            );
        },
      }),
    );
    const emptyInput = emptyWrapper.get("input");
    emptyInput.element.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
    );
    await nextTick();
    expect(emptyCalls).toHaveLength(1);
    expect(emptyCalls[0]?.key).toBe("Escape");
    emptyWrapper.unmount();

    for (const flags of [{ isDisabled: true }, { isReadOnly: true }]) {
      const calls: KeyboardEvent[] = [];
      const wrapper = mount(
        defineComponent({
          setup() {
            return () =>
              h(
                SearchField,
                { modelValue: "query", ...flags },
                () =>
                  h(SearchField.Input, {
                    onKeydown: (event: KeyboardEvent) => calls.push(event),
                  }),
              );
          },
        }),
      );
      wrapper.get("input").element.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }),
      );
      await nextTick();
      expect(calls).toHaveLength(1);
      expect(calls[0]?.key).toBe("Escape");
      wrapper.unmount();
    }
  });
});
