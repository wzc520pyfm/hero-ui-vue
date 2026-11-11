import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { describe, expect, it, afterEach } from "vitest";
import { Button } from "../button";
import { AlertDialog } from "./index";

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
  setup() {
    return () =>
      h(AlertDialog, () => [
        h(Button, { variant: "danger" }, () => "Delete Project"),
        h(AlertDialog.Backdrop, () =>
          h(AlertDialog.Container, () =>
            h(AlertDialog.Dialog, () => [
              h(AlertDialog.CloseTrigger),
              h(AlertDialog.Header, () => [
                h(AlertDialog.Icon, { status: "danger" }),
                h(AlertDialog.Heading, () => "Delete project permanently?"),
              ]),
              h(AlertDialog.Body, () => h("p", () => "This cannot be undone.")),
              h(AlertDialog.Footer, () => [
                h(Button, { slot: "close", variant: "tertiary" }, () => "Cancel"),
                h(Button, { slot: "close", variant: "danger" }, () => "Delete Project"),
              ]),
            ]),
          ),
        ),
      ]);
  },
});

describe("AlertDialog", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("opens with alertdialog role, official classes, and danger icon by default", async () => {
    const wrapper = mount(Sample, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    await flushPromises();
    expect(query("alert-dialog-backdrop")!.classList.contains("alert-dialog__backdrop")).toBe(true);
    expect(query("alert-dialog-container")!.classList.contains("alert-dialog__container")).toBe(
      true,
    );
    const dialog = query("alert-dialog-dialog")!;
    expect(dialog.getAttribute("role")).toBe("alertdialog");
    expect(dialog.classList.contains("alert-dialog__dialog")).toBe(true);
    expect(query("alert-dialog-heading")!.classList.contains("alert-dialog__heading")).toBe(true);
    const icon = query("alert-dialog-icon")!;
    expect(icon.classList.contains("alert-dialog__icon")).toBe(true);
    expect(icon.classList.contains("alert-dialog__icon--danger")).toBe(true);
    expect(query("alert-dialog-default-icon")).not.toBeNull();
    expect(query("alert-dialog-close-trigger")!.classList.contains("alert-dialog__close-trigger")).toBe(
      true,
    );
    wrapper.unmount();
  });

  it("does not dismiss on backdrop click or Escape by default", async () => {
    const wrapper = mount(Sample, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    pointerClick(query("alert-dialog-backdrop")!);
    await nextTick();
    await new Promise((r) => setTimeout(r, 50));
    expect(query("alert-dialog-backdrop")).not.toBeNull();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await nextTick();
    await new Promise((r) => setTimeout(r, 50));
    expect(query("alert-dialog-backdrop")).not.toBeNull();
    const cancel = Array.from(document.querySelectorAll("button")).find(
      (el) => el.textContent === "Cancel",
    )!;
    pointerClick(cancel);
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("alert-dialog-backdrop")).toBeNull();
    wrapper.unmount();
  });

  it("applies status classes on AlertDialog.Icon", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(AlertDialog, { defaultOpen: true }, () =>
            h(AlertDialog.Backdrop, { defaultOpen: true }, () =>
              h(AlertDialog.Container, () =>
                h(AlertDialog.Dialog, () =>
                  h(AlertDialog.Header, () => [
                    h(AlertDialog.Icon, { status: "success" }),
                    h(AlertDialog.Heading, () => "Done"),
                  ]),
                ),
              ),
            ),
          );
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    await nextTick();
    const icon = query("alert-dialog-icon")!;
    expect(icon.classList.contains("alert-dialog__icon--success")).toBe(true);
    wrapper.unmount();
  });
});
