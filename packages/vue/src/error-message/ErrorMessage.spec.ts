import { mount, flushPromises } from "@vue/test-utils";
import { computed, defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it } from "vitest";
import { Input } from "../input";
import { Label } from "../label";
import { Tag } from "../tag";
import { TagGroup } from "../tag-group";
import { TextField } from "../textfield";
import { ErrorMessage } from "./ErrorMessage";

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

describe("ErrorMessage", () => {
  it("exposes the official span, class, data-slot, and errorMessage slot standalone", () => {
    const wrapper = mount(ErrorMessage, { slots: { default: "Something went wrong" } });
    const el = wrapper.get("[data-slot='error-message']");
    expect(el.element.tagName.toLowerCase()).toBe("span");
    expect(el.classes()).toEqual(["error-message"]);
    expect(el.attributes("slot")).toBe("errorMessage");
    expect(el.attributes("id")).toBeUndefined();
    expect(el.attributes("role")).toBeUndefined();
    expect(el.text()).toBe("Something went wrong");
  });

  it("keeps an author id and role, and merges extra classes", () => {
    const wrapper = mount(ErrorMessage, {
      attrs: { id: "topic-error", role: "alert", class: "font-medium text-danger" },
      slots: { default: "Choose one" },
    });
    const el = wrapper.get("span");
    expect(el.attributes("id")).toBe("topic-error");
    expect(el.attributes("role")).toBe("alert");
    expect(el.attributes("slot")).toBe("errorMessage");
    expect(el.classes()).toEqual(
      expect.arrayContaining(["error-message", "font-medium", "text-danger"]),
    );
  });

  it("uses elementType, then as, to override the span host", () => {
    const byType = mount(ErrorMessage, {
      props: { elementType: "p" },
      slots: { default: "Hi" },
    });
    expect(byType.element.tagName.toLowerCase()).toBe("p");
    expect(byType.attributes("data-slot")).toBe("error-message");
    expect(byType.attributes("slot")).toBe("errorMessage");

    const byAs = mount(ErrorMessage, {
      props: { as: "div" },
      slots: { default: "Hi" },
    });
    expect(byAs.element.tagName.toLowerCase()).toBe("div");

    const typeWins = mount(ErrorMessage, {
      props: { elementType: "p", as: "div" },
      slots: { default: "Hi" },
    });
    expect(typeWins.element.tagName.toLowerCase()).toBe("p");
  });

  it("stays in aria-describedby while mounted, including when the field is valid", async () => {
    const invalid = ref(false);
    const show = ref(true);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(TextField, { isInvalid: invalid.value }, () => [
              h(Input),
              show.value
                ? h(ErrorMessage, { id: "nick-error" }, () => "Please enter a nickname")
                : null,
            ]);
        },
      }),
    );
    await nextTick();
    const input = wrapper.get("input");
    expect(wrapper.get("[data-slot='error-message']").attributes("id")).toBe("nick-error");
    expect(input.attributes("aria-describedby")?.split(/\s+/)).toContain("nick-error");

    invalid.value = true;
    await nextTick();
    expect(input.attributes("aria-describedby")?.split(/\s+/)).toContain("nick-error");

    show.value = false;
    await nextTick();
    const describedBy = input.attributes("aria-describedby")?.split(/\s+/) ?? [];
    expect(describedBy).not.toContain("nick-error");
    expect(wrapper.find("[data-slot='error-message']").exists()).toBe(false);
  });

  it("renders when TagGroup is the parent", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(TagGroup, { selectionMode: "multiple" }, () => [
              h(Label, () => "Amenities"),
              h(TagGroup.List, () => h(Tag, { id: "laundry" }, () => "Laundry")),
              h(ErrorMessage, () => "Please select at least one category"),
            ]);
        },
      }),
    );
    expect(wrapper.find("[data-slot='error-message']").exists()).toBe(true);
    expect(wrapper.text()).toContain("Please select at least one category");
    expect(wrapper.get("[data-slot='error-message']").attributes("slot")).toBe("errorMessage");
  });

  it("supports gating by selection state inside TagGroup", async () => {
    const selected = ref(new Set<string>());
    const wrapper = mount(
      defineComponent({
        setup() {
          const isInvalid = computed(() => selected.value.size === 0);
          return () =>
            h(
              TagGroup,
              {
                selectionMode: "multiple",
                selectedKeys: selected.value,
                "onUpdate:selectedKeys": (value: Set<string>) => {
                  selected.value = value;
                },
              },
              () => [
                h(Label, () => "Amenities"),
                h(TagGroup.List, () => h(Tag, { id: "laundry" }, () => "Laundry")),
                isInvalid.value
                  ? h(ErrorMessage, () => "Please select at least one category")
                  : null,
              ],
            );
        },
      }),
      { attachTo: document.body },
    );

    expect(wrapper.text()).toContain("Please select at least one category");
    pointerClick(wrapper.get("[data-slot='tag']").element);
    await nextTick();
    await flushPromises();
    expect(wrapper.text()).not.toContain("Please select at least one category");
    wrapper.unmount();
  });
});
