import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Label } from "../label";
import { Tag } from "../tag";
import { TagGroup } from "./index";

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

describe("TagGroup", () => {
  it("renders official classes and inherits size/variant", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(TagGroup, { size: "sm", variant: "surface" }, () => [
              h(Label, () => "Categories"),
              h(TagGroup.List, () => [
                h(Tag, { id: "news" }, () => "News"),
                h(Tag, { id: "travel" }, () => "Travel"),
              ]),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("[data-slot='tag-group']").classes()).toContain("tag-group");
    expect(wrapper.get("[data-slot='tag-group-list']").classes()).toContain("tag-group__list");
    const tag = wrapper.get("[data-slot='tag']");
    expect(tag.classes()).toContain("tag");
    expect(tag.classes()).toContain("tag--sm");
    expect(tag.classes()).toContain("tag--surface");
    expect(wrapper.find("[data-slot='tag-remove-button']").exists()).toBe(false);
    wrapper.unmount();
  });

  it("selects tags in multiple mode and reports selected-keys", async () => {
    const keys = ref(new Set<string>());
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              TagGroup,
              {
                selectionMode: "multiple",
                selectedKeys: keys.value,
                "onUpdate:selectedKeys": (value: Set<string>) => {
                  keys.value = value as Set<string>;
                },
              },
              () =>
                h(TagGroup.List, () => [
                  h(Tag, { id: "news" }, () => "News"),
                  h(Tag, { id: "travel" }, () => "Travel"),
                ]),
            );
        },
      }),
      { attachTo: document.body },
    );
    const tags = wrapper.findAll("[data-slot='tag']");
    pointerClick(tags[0].element);
    await nextTick();
    await flushPromises();
    pointerClick(tags[1].element);
    await nextTick();
    expect(keys.value.has("news")).toBe(true);
    expect(keys.value.has("travel")).toBe(true);
    wrapper.unmount();
  });

  it("auto-renders a remove button when onRemove is provided", async () => {
    const removed: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              TagGroup,
              {
                onRemove: (keys: Set<string>) => {
                  removed.push(...keys);
                },
              },
              () => h(TagGroup.List, () => [h(Tag, { id: "news" }, () => "News")]),
            );
        },
      }),
      { attachTo: document.body },
    );
    const button = wrapper.get("[data-slot='tag-remove-button']");
    expect(button.classes()).toContain("tag__remove-button");
    pointerClick(button.element);
    await nextTick();
    expect(removed).toEqual(["news"]);
    wrapper.unmount();
  });

  it("maps official render to as without leaking the prop", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(TagGroup, { as: "section", "data-custom": "tags", "aria-label": "Tags" }, () => "Tags");
        },
      }),
    );
    const root = wrapper.get("[data-slot='tag-group']");
    expect(root.element.tagName).toBe("SECTION");
    expect(root.attributes("data-custom")).toBe("tags");
    expect(root.attributes("as")).toBeUndefined();
    wrapper.unmount();
  });
});
