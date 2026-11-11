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
});
