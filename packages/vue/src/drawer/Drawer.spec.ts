import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { describe, expect, it, afterEach } from "vitest";
import { Button } from "../button";
import { Drawer } from "./index";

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

const Sample = defineComponent({
  props: {
    placement: { type: String, default: "right" },
    isDismissable: { type: Boolean, default: true },
  },
  setup(props) {
    return () =>
      h(Drawer, () => [
        h(Button, { variant: "secondary" }, () => "Open Drawer"),
        h(Drawer.Backdrop, { isDismissable: props.isDismissable }, () =>
          h(Drawer.Content, { placement: props.placement as "right" }, () =>
            h(Drawer.Dialog, () => [
              h(Drawer.Handle),
              h(Drawer.CloseTrigger),
              h(Drawer.Header, () => h(Drawer.Heading, () => "Drawer Title")),
              h(Drawer.Body, () => h("p", () => "Body")),
              h(Drawer.Footer, () => h(Button, { slot: "close" }, () => "Done")),
            ]),
          ),
        ),
      ]);
  },
});

describe("Drawer", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("opens and applies official classes, slots, and placement", async () => {
    const wrapper = mount(Sample, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    await flushPromises();
    expect(query("drawer-backdrop")!.classList.contains("drawer__backdrop")).toBe(true);
    expect(query("drawer-content")!.classList.contains("drawer__content--right")).toBe(true);
    expect(query("drawer-content")!.getAttribute("data-placement")).toBe("right");
    const dialog = query("drawer-dialog")!;
    expect(dialog.classList.contains("drawer__dialog--right")).toBe(true);
    expect(dialog.getAttribute("role")).toBe("dialog");
    expect(query("drawer-heading")!.textContent).toBe("Drawer Title");
    expect(query("drawer-handle")!.getAttribute("aria-hidden")).toBe("true");
    expect(query("drawer-handle-bar")).not.toBeNull();
    expect(query("drawer-close-trigger")!.classList.contains("drawer__close-trigger")).toBe(true);
    wrapper.unmount();
  });

  it("closes via slot=close and stays open when isDismissable is false", async () => {
    const wrapper = mount(Sample, {
      attachTo: document.body,
      props: { isDismissable: false },
    });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    query("drawer-backdrop")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await nextTick();
    expect(query("drawer-backdrop")).not.toBeNull();
    const done = Array.from(document.querySelectorAll("button")).find((el) => el.textContent === "Done")!;
    pointerClick(done);
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("drawer-backdrop")).toBeNull();
    wrapper.unmount();
  });

  it("supports defaultOpen on the root", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Drawer, { defaultOpen: true }, () =>
            h(Drawer.Backdrop, () =>
              h(Drawer.Content, () =>
                h(Drawer.Dialog, () => h(Drawer.Heading, () => "Open")),
              ),
            ),
          );
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    await nextTick();
    expect(query("drawer-heading")!.textContent).toBe("Open");
    wrapper.unmount();
  });
});
