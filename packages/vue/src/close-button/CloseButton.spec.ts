import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { describe, expect, it } from "vitest";
import { CloseButton } from "./CloseButton";
import { Tag } from "../tag";
import { TagGroup } from "../tag-group";
import { SearchField } from "../search-field";

const pointerOpts = {
  bubbles: true,
  button: 0,
  pointerId: 1,
  pointerType: "mouse" as const,
  clientX: 8,
  clientY: 8,
};

function pointerDown(el: Element) {
  el.dispatchEvent(new PointerEvent("pointerdown", pointerOpts));
}

function pointerUp(el: Element) {
  el.dispatchEvent(new PointerEvent("pointerup", pointerOpts));
}

function pointerClick(el: Element) {
  pointerDown(el);
  pointerUp(el);
}

// Forwards the parent default slot to CloseButton, mimicking TagRemoveButton etc.
const ForwardingCloseButtonWrapper = defineComponent({
  name: "ForwardingCloseButtonWrapper",
  setup(_props, { slots }) {
    return () => h(CloseButton, {}, () => slots.default?.());
  },
});

describe("CloseButton", () => {
  it("renders the official close icon, BEM classes, and default aria-label", () => {
    const wrapper = mount(CloseButton);
    const el = wrapper.get("button");
    expect(el.attributes("data-slot")).toBe("close-button");
    expect(el.attributes("type")).toBe("button");
    expect(el.attributes("aria-label")).toBe("Close");
    expect(el.classes()).toEqual(expect.arrayContaining(["close-button", "close-button--default"]));
    const icon = el.get("svg");
    expect(icon.attributes("data-slot")).toBe("close-button-icon");
    expect(icon.attributes("aria-hidden")).toBe("true");
    expect(icon.find("path").attributes("d")).toContain("M3.47 3.47a.75.75 0 0 1 1.06 0L8 6.94");
  });

  it("uses a custom icon and does not override an explicit aria-label", () => {
    const wrapper = mount(CloseButton, {
      attrs: { "aria-label": "Dismiss banner" },
      slots: { default: "<span data-test='custom'>x</span>" },
    });
    expect(wrapper.get("button").attributes("aria-label")).toBe("Dismiss banner");
    expect(wrapper.get("[data-test='custom']").text()).toBe("x");
    expect(wrapper.find("svg").exists()).toBe(false);
    expect(wrapper.find('[data-slot="close-button-icon"]').exists()).toBe(false);
  });

  it("prefers an explicit aria-label and skips the default when aria-labelledby is set", () => {
    const labelled = mount(CloseButton, {
      attrs: { "aria-label": "Dismiss", "aria-labelledby": "title" },
    });
    expect(labelled.get("button").attributes("aria-label")).toBe("Dismiss");
    expect(labelled.get("button").attributes("aria-labelledby")).toBe("title");

    const labelledOnly = mount(CloseButton, {
      attrs: { "aria-labelledby": "title" },
    });
    expect(labelledOnly.get("button").attributes("aria-label")).toBeUndefined();
    expect(labelledOnly.get("button").attributes("aria-labelledby")).toBe("title");
  });

  it("passes data attributes through", () => {
    const wrapper = mount(CloseButton, { attrs: { "data-testid": "close" } });
    expect(wrapper.get("[data-testid='close']").attributes("data-slot")).toBe("close-button");
  });

  it("supports hover state and clears it on leave", async () => {
    const wrapper = mount(CloseButton);
    const el = wrapper.get("button");
    el.element.dispatchEvent(new PointerEvent("pointerenter", { bubbles: true }));
    await nextTick();
    expect(el.attributes("data-hovered")).toBe("true");
    el.element.dispatchEvent(new PointerEvent("pointerleave", { bubbles: true }));
    await nextTick();
    expect(el.attributes("data-hovered")).toBeUndefined();
  });

  it("supports press state", async () => {
    const wrapper = mount(CloseButton);
    const el = wrapper.get("button");
    pointerDown(el.element);
    await nextTick();
    expect(el.attributes("data-pressed")).toBe("true");
    pointerUp(el.element);
    await nextTick();
    expect(el.attributes("data-pressed")).toBeUndefined();
  });

  it("emits press and respects isDisabled", async () => {
    const wrapper = mount(CloseButton);
    pointerClick(wrapper.get("button").element);
    await nextTick();
    expect(wrapper.emitted("press")).toHaveLength(1);

    await wrapper.setProps({ isDisabled: true });
    const el = wrapper.get("button");
    expect(el.attributes("disabled")).toBe("");
    expect(el.attributes("aria-disabled")).toBe("true");
    expect(el.attributes("data-disabled")).toBe("true");
    pointerClick(el.element);
    await nextTick();
    expect(wrapper.emitted("press")).toHaveLength(1);
  });

  it("exposes no hover state when disabled", async () => {
    const wrapper = mount(CloseButton, { props: { isDisabled: true } });
    const el = wrapper.get("button");
    el.element.dispatchEvent(new PointerEvent("pointerenter", { bubbles: true }));
    await nextTick();
    expect(el.attributes("data-hovered")).toBeUndefined();
  });

  it("sets data-focus-visible after a keyboard focus", async () => {
    const wrapper = mount(CloseButton, { attachTo: document.body });
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab", bubbles: true }));
    wrapper.get("button").element.dispatchEvent(new FocusEvent("focus", { bubbles: true }));
    await nextTick();
    expect(wrapper.get("button").attributes("data-focused")).toBe("true");
    expect(wrapper.get("button").attributes("data-focus-visible")).toBe("true");
    wrapper.unmount();
  });

  it("passes pressed state to the default scoped slot", async () => {
    const wrapper = mount(CloseButton, {
      slots: {
        default: (state: { isPressed: boolean }) => (state.isPressed ? "pressed" : "idle"),
      },
    });
    expect(wrapper.get("button").text()).toBe("idle");
    pointerDown(wrapper.get("button").element);
    await nextTick();
    expect(wrapper.get("button").text()).toBe("pressed");
  });

  it("renders the default close icon when no slot content is provided", () => {
    const wrapper = mount(ForwardingCloseButtonWrapper);
    expect(wrapper.get("button").find("svg").exists()).toBe(true);
    expect(wrapper.get("button").find('[data-slot="close-button-icon"]').exists()).toBe(true);
  });

  it("renders forwarded slot content and no default icon when content is provided", () => {
    const wrapper = mount(ForwardingCloseButtonWrapper, {
      slots: { default: "<b data-test='custom'>c</b>" },
    });
    expect(wrapper.get("[data-test='custom']").text()).toBe("c");
    expect(wrapper.find("svg").exists()).toBe(false);
    expect(wrapper.find('[data-slot="close-button-icon"]').exists()).toBe(false);
  });

  it("renders the default close icon in the auto-created Tag remove button", () => {
    const wrapper = mount(
      h(
        TagGroup,
        { onRemove: () => {} },
        () => h(TagGroup.List, () => [h(Tag, { id: "news" }, () => "News")]),
      ),
    );
    const button = wrapper.get("[data-slot='tag-remove-button']");
    expect(button.find("svg").exists()).toBe(true);
    expect(button.find('[data-slot="close-button-icon"]').exists()).toBe(true);
  });

  it("renders the default close icon in the SearchField clear button when no slot content is provided", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              SearchField,
              { modelValue: "query" },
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
    const button = wrapper.get("[data-slot='search-field-clear-button']");
    expect(button.find("svg").exists()).toBe(true);
    expect(button.find('[data-slot="close-button-icon"]').exists()).toBe(true);
  });
});
