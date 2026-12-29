import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it, afterEach } from "vitest";
import { Button } from "../button";
import { useOverlayState } from "../overlay";
import { Modal } from "./index";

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
    isDismissable: { type: Boolean, default: true },
    isKeyboardDismissDisabled: { type: Boolean, default: false },
  },
  setup(props) {
    return () =>
      h(Modal, () => [
        h(Button, null, () => "Open Modal"),
        h(
          Modal.Backdrop,
          {
            isDismissable: props.isDismissable,
            isKeyboardDismissDisabled: props.isKeyboardDismissDisabled,
          },
          () =>
            h(Modal.Container, () =>
              h(Modal.Dialog, { "class": "sm:max-w-[360px]" }, (slot: { close: () => void }) => [
                h(Modal.CloseTrigger),
                h(Modal.Header, () => [
                  h(Modal.Icon, { class: "bg-default" }),
                  h(Modal.Heading, () => "Welcome"),
                ]),
                h(Modal.Body, () => h("p", () => "Body copy")),
                h(Modal.Footer, () => [
                  h(Button, { slot: "close", variant: "secondary" }, () => "Cancel"),
                  h(Button, { onPress: () => slot.close() }, () => "Confirm"),
                ]),
              ]),
            ),
        ),
      ]);
  },
});

describe("Modal", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("sets visual viewport custom properties on the backdrop and syncs trigger aria-expanded", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Modal, () => [
              h(Modal.Trigger, () => "Open"),
              h(Button, null, () => "Open Modal"),
              h(Modal.Backdrop, () =>
                h(Modal.Container, () =>
                  h(Modal.Dialog, () => h(Modal.Body, () => "Body")),
                ),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    expect(wrapper.get("button").attributes("aria-expanded")).toBe("false");
    expect(wrapper.get("[data-slot='modal-trigger']").attributes("aria-expanded")).toBe("false");
    pointerClick(wrapper.get("button").element);
    await nextTick();
    await flushPromises();
    expect(wrapper.get("button").attributes("aria-expanded")).toBe("true");
    expect(wrapper.get("[data-slot='modal-trigger']").attributes("aria-expanded")).toBe("true");
    const backdrop = query("modal-backdrop") as HTMLElement;
    expect(backdrop.style.getPropertyValue("--visual-viewport-width")).toBe(
      `${window.innerWidth}px`,
    );
    expect(backdrop.style.getPropertyValue("--visual-viewport-height")).toBe(
      `${window.innerHeight}px`,
    );
    expect(backdrop.style.getPropertyValue("--page-width")).not.toBe("");
    expect(backdrop.style.getPropertyValue("--page-height")).not.toBe("");
    wrapper.unmount();
  });

  it("opens from an implicit Button trigger and applies official classes and data-slots", async () => {
    const wrapper = mount(Sample, { attachTo: document.body });
    expect(query("modal-backdrop")).toBeNull();
    pointerClick(wrapper.get("button").element);
    await nextTick();
    await flushPromises();
    const backdrop = query("modal-backdrop");
    expect(backdrop).not.toBeNull();
    expect(backdrop!.classList.contains("modal__backdrop")).toBe(true);
    expect(backdrop!.classList.contains("modal__backdrop--opaque")).toBe(true);
    expect(query("modal-container")!.classList.contains("modal__container")).toBe(true);
    expect(query("modal-container")!.getAttribute("data-placement")).toBe("auto");
    const dialog = query("modal-dialog")!;
    expect(dialog.classList.contains("modal__dialog")).toBe(true);
    expect(dialog.getAttribute("role")).toBe("dialog");
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(query("modal-header")!.classList.contains("modal__header")).toBe(true);
    expect(query("modal-heading")!.classList.contains("modal__heading")).toBe(true);
    expect(query("modal-heading")!.textContent).toBe("Welcome");
    expect(query("modal-body")!.classList.contains("modal__body")).toBe(true);
    expect(query("modal-footer")!.classList.contains("modal__footer")).toBe(true);
    expect(query("modal-icon")!.classList.contains("modal__icon")).toBe(true);
    expect(query("modal-close-trigger")!.classList.contains("modal__close-trigger")).toBe(true);
    expect(query("modal-dialog")!.classList.contains("modal__dialog--md")).toBe(true);
    wrapper.unmount();
  });

  it("closes via slot=close, CloseTrigger, and Dialog slot close()", async () => {
    const wrapper = mount(Sample, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    expect(query("modal-backdrop")).not.toBeNull();
    const cancel = Array.from(document.querySelectorAll("button")).find(
      (el) => el.textContent === "Cancel",
    )!;
    pointerClick(cancel);
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("modal-backdrop")).toBeNull();

    pointerClick(wrapper.get("button").element);
    await nextTick();
    pointerClick(query("modal-close-trigger")!);
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("modal-backdrop")).toBeNull();

    pointerClick(wrapper.get("button").element);
    await nextTick();
    const confirm = Array.from(document.querySelectorAll("button")).find(
      (el) => el.textContent === "Confirm",
    )!;
    pointerClick(confirm);
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("modal-backdrop")).toBeNull();
    wrapper.unmount();
  });

  it("supports controlled Backdrop state and useOverlayState", async () => {
    const Host = defineComponent({
      setup() {
        const isOpen = ref(false);
        const state = useOverlayState();
        return () =>
          h("div", [
            h(Button, { onPress: () => (isOpen.value = true) }, () => "Open A"),
            h(Button, { onPress: () => state.toggle() }, () => "Toggle B"),
            h(Modal.Backdrop, {
              isOpen: isOpen.value,
              "onUpdate:isOpen": (value: boolean) => (isOpen.value = value),
              "onOpen-change": (value: boolean) => (isOpen.value = value),
            }, () =>
              h(Modal.Container, () =>
                h(Modal.Dialog, () => h(Modal.Heading, () => "A")),
              ),
            ),
            h(Modal.Backdrop, {
              isOpen: state.isOpen,
              onOpenChange: state.setOpen,
              "onUpdate:isOpen": (value: boolean) => state.setOpen(value),
              "onOpen-change": (value: boolean) => state.setOpen(value),
            }, () =>
              h(Modal.Container, () =>
                h(Modal.Dialog, () => h(Modal.Heading, () => "B")),
              ),
            ),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    expect(query("modal-backdrop")).toBeNull();
    const buttons = wrapper.findAll("button");
    pointerClick(buttons[0].element);
    await nextTick();
    expect(query("modal-heading")!.textContent).toBe("A");
    query("modal-backdrop")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("modal-backdrop")).toBeNull();

    pointerClick(buttons[1].element);
    await nextTick();
    expect(query("modal-heading")!.textContent).toBe("B");
    wrapper.unmount();
  });

  it("respects isDismissable and isKeyboardDismissDisabled", async () => {
    const wrapper = mount(Sample, {
      attachTo: document.body,
      props: { isDismissable: false, isKeyboardDismissDisabled: true },
    });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    expect(query("modal-backdrop")).not.toBeNull();
    query("modal-backdrop")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await nextTick();
    await new Promise((r) => setTimeout(r, 50));
    expect(query("modal-backdrop")).not.toBeNull();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await nextTick();
    await new Promise((r) => setTimeout(r, 50));
    expect(query("modal-backdrop")).not.toBeNull();
    wrapper.unmount();
  });

  it("closes on Escape and backdrop click by default", async () => {
    const wrapper = mount(Sample, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("modal-backdrop")).toBeNull();

    pointerClick(wrapper.get("button").element);
    await nextTick();
    query("modal-backdrop")!.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("modal-backdrop")).toBeNull();
    wrapper.unmount();
  });
});
