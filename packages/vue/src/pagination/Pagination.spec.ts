import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Pagination } from "./index";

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

describe("Pagination", () => {
  it("applies official classes, size, and composition slots", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Pagination, { size: "sm", class: "justify-center" }, () => [
              h(Pagination.Summary, () => "Showing 1-10 of 100 results"),
              h(Pagination.Content, () => [
                h(Pagination.Item, () =>
                  h(Pagination.Previous, { isDisabled: true }, () => [
                    h(Pagination.PreviousIcon),
                    h("span", "Previous"),
                  ]),
                ),
                h(Pagination.Item, () => h(Pagination.Link, { isActive: true }, () => "1")),
                h(Pagination.Item, () => h(Pagination.Ellipsis)),
                h(Pagination.Item, () => h(Pagination.Link, () => "10")),
                h(Pagination.Item, () =>
                  h(Pagination.Next, () => [h("span", "Next"), h(Pagination.NextIcon)]),
                ),
              ]),
            ]);
        },
      }),
    );
    const root = wrapper.get("[data-slot='pagination']");
    expect(root.classes()).toEqual(expect.arrayContaining(["pagination", "pagination--sm"]));
    expect(root.attributes("role")).toBe("navigation");
    expect(root.attributes("aria-label")).toBe("pagination");
    expect(wrapper.get("[data-slot='pagination-summary']").classes()).toContain(
      "pagination__summary",
    );
    expect(wrapper.get("[data-slot='pagination-content']").classes()).toContain(
      "pagination__content",
    );
    expect(wrapper.get("[data-slot='pagination-item']").classes()).toContain("pagination__item");
    const active = wrapper.get("[data-slot='pagination-link'][data-active='true']");
    expect(active.classes()).toContain("pagination__link");
    expect(active.attributes("aria-current")).toBe("page");
    expect(wrapper.get("[data-slot='pagination-previous']").classes()).toContain(
      "pagination__link--nav",
    );
    expect(wrapper.get("[data-slot='pagination-previous']").attributes("disabled")).toBeDefined();
    expect(wrapper.get("[data-slot='pagination-previous-icon']").attributes("aria-hidden")).toBe(
      "true",
    );
    expect(wrapper.get("[data-slot='pagination-ellipsis']").attributes("aria-hidden")).toBe(
      "true",
    );
    expect(wrapper.get("[data-slot='pagination-ellipsis']").text()).toBe("…");
  });

  it("emits @press on links and nav buttons", async () => {
    const page = ref(1);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Pagination, () =>
              h(Pagination.Content, () => [
                h(Pagination.Item, () =>
                  h(
                    Pagination.Previous,
                    { isDisabled: page.value === 1, onPress: () => (page.value -= 1) },
                    () => "Prev",
                  ),
                ),
                h(Pagination.Item, () =>
                  h(
                    Pagination.Link,
                    { isActive: page.value === 2, onPress: () => (page.value = 2) },
                    () => "2",
                  ),
                ),
                h(Pagination.Item, () =>
                  h(Pagination.Next, { onPress: () => (page.value += 1) }, () => "Next"),
                ),
              ]),
            );
        },
      }),
    );
    pointerClick(wrapper.get("[data-slot='pagination-link']").element);
    await nextTick();
    expect(page.value).toBe(2);
    pointerClick(wrapper.get("[data-slot='pagination-next']").element);
    await nextTick();
    expect(page.value).toBe(3);
    pointerClick(wrapper.get("[data-slot='pagination-previous']").element);
    await nextTick();
    expect(page.value).toBe(2);
  });
});
