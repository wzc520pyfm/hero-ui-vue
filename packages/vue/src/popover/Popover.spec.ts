import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { describe, expect, it, afterEach } from "vitest";
import { Button } from "../button";
import { Popover } from "./index";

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

function query(slot: string) {
  return document.querySelector(`[data-slot='${slot}']`);
}

describe("Popover", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("opens from an implicit Button and applies official classes", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Popover, () => [
            h(Button, () => "Click me"),
            h(Popover.Content, { class: "max-w-64", placement: "bottom" }, () =>
              h(Popover.Dialog, () => [
                h(Popover.Arrow),
                h(Popover.Heading, () => "Popover Title"),
                h("p", () => "Body"),
              ]),
            ),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    await flushPromises();
    const content = query("popover")!;
    expect(content.classList.contains("popover")).toBe(true);
    expect(content.getAttribute("data-placement")).toBe("bottom");
    expect(query("popover-dialog")!.classList.contains("popover__dialog")).toBe(true);
    expect(query("popover-heading")!.classList.contains("popover__heading")).toBe(true);
    expect(query("popover-heading")!.textContent).toBe("Popover Title");
    expect(query("popover-overlay-arrow")).not.toBeNull();
    wrapper.unmount();
  });

  it("closes on Escape and outside click", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Popover, () => [
            h(Button, () => "Open"),
            h(Popover.Content, () => h(Popover.Dialog, () => h(Popover.Heading, () => "Hi"))),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    expect(query("popover")).not.toBeNull();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("popover")).toBeNull();

    pointerClick(wrapper.get("button").element);
    await nextTick();
    document.body.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("popover")).toBeNull();
    wrapper.unmount();
  });
});
