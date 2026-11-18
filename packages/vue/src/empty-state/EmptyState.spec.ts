import { mount } from "@vue/test-utils";
import { defineComponent, h } from "vue";
import { describe, expect, it } from "vitest";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("renders the official empty-state class and default message", () => {
    const wrapper = mount(EmptyState);
    const root = wrapper.get("[data-slot='empty-state']");
    expect(root.classes()).toContain("empty-state");
    expect(root.text()).toBe("No results found");
  });

  it("renders slot content", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => h(EmptyState, () => "Nothing here");
        },
      }),
    );
    expect(wrapper.get("[data-slot='empty-state']").text()).toBe("Nothing here");
  });
});
