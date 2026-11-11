import { mount } from "@vue/test-utils";
import { defineComponent, h } from "vue";
import { describe, expect, it } from "vitest";
import { Card } from "./index";

describe("Card", () => {
  it("renders compound slots with official classes and data-slot values", () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Card, { variant: "secondary", class: "w-[320px]" }, () => [
            h(Card.Header, () => [
              h(Card.Title, () => "Title"),
              h(Card.Description, () => "Description"),
            ]),
            h(Card.Content, () => "Body"),
            h(Card.Footer, () => "Footer"),
          ]);
      },
    });
    const wrapper = mount(Host);
    const root = wrapper.get('[data-slot="card"]');
    expect(root.classes()).toEqual(expect.arrayContaining(["card", "card--secondary", "w-[320px]"]));
    expect(wrapper.get('[data-slot="card-header"]').classes()).toContain("card__header");
    expect(wrapper.get('[data-slot="card-title"]').element.tagName).toBe("H3");
    expect(wrapper.get('[data-slot="card-title"]').text()).toBe("Title");
    expect(wrapper.get('[data-slot="card-description"]').element.tagName).toBe("P");
    expect(wrapper.get('[data-slot="card-content"]').text()).toBe("Body");
    expect(wrapper.get('[data-slot="card-footer"]').text()).toBe("Footer");
  });
});
