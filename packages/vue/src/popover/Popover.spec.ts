import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, onMounted, ref } from "vue";
import { describe, expect, it, afterEach, vi } from "vitest";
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

async function nextFrame() {
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("requestAnimationFrame did not run")), 1000);
    requestAnimationFrame(() => {
      clearTimeout(timer);
      resolve();
    });
  });
}

function finishExit() {
  const popover = query("popover");
  expect(popover).not.toBeNull();
  popover!.dispatchEvent(new Event("animationend"));
}

/**
 * A child that takes focus in its own mount, which runs before the dialog's
 * mount hook. Official `useDialog` must leave that child focused.
 */
const AlreadyFocusedChild = defineComponent({
  setup() {
    const el = ref<HTMLButtonElement | null>(null);
    onMounted(() => {
      el.value?.focus();
    });
    return () => h("button", { ref: el, type: "button" }, "Already focused");
  },
});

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

  it("moves focus into the dialog and restores the trigger on Escape", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Popover, () => [
            h(Button, () => "Open popover"),
            h(Popover.Content, () =>
              h(Popover.Dialog, () => [
                h(Popover.Heading, () => "Popover heading"),
                h("p", () => "This is the popover content"),
                h(Button, () => "Inside action"),
              ]),
            ),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    const trigger = wrapper.get("button").element as HTMLButtonElement;
    // A real click focuses the trigger before the press opens the popover.
    trigger.focus();
    const focus = vi.spyOn(HTMLElement.prototype, "focus");
    pointerClick(trigger);
    await nextTick();
    await flushPromises();

    const dialog = query("popover-dialog") as HTMLElement;
    const heading = query("popover-heading") as HTMLElement;
    expect(dialog).not.toBeNull();
    expect(dialog.getAttribute("tabindex")).toBe("-1");
    expect(dialog.contains(document.activeElement)).toBe(true);
    expect(document.activeElement).toBe(dialog);
    const dialogFocusCalls = focus.mock.calls.filter(
      (_, index) => (focus.mock.instances as unknown[])[index] === dialog,
    );
    expect(dialogFocusCalls).toEqual([[{ preventScroll: true }]]);
    expect(heading.id).not.toBe("");
    expect(dialog.getAttribute("aria-labelledby")).toBe(heading.id);
    focus.mockRestore();

    const restore = vi.spyOn(trigger, "focus");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    await nextTick();
    expect(query("popover")).not.toBeNull();
    expect(restore).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(trigger);

    finishExit();
    await nextTick();
    await flushPromises();
    await nextFrame();

    expect(query("popover")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(restore).toHaveBeenCalledTimes(1);
    expect(restore).toHaveBeenCalledWith({ preventScroll: true });
    wrapper.unmount();
  });

  it("leaves a child that is already focused inside the dialog", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Popover, () => [
            h(Button, () => "Open popover"),
            h(Popover.Content, () =>
              h(Popover.Dialog, () => [h(Popover.Heading, () => "Title"), h(AlreadyFocusedChild)]),
            ),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    const trigger = wrapper.get("button").element as HTMLButtonElement;
    trigger.focus();
    pointerClick(trigger);
    await nextTick();
    await flushPromises();

    const dialog = query("popover-dialog") as HTMLElement;
    const child = dialog.querySelector("button") as HTMLButtonElement;
    expect(document.activeElement).toBe(child);
    expect(document.activeElement).not.toBe(dialog);
    wrapper.unmount();
  });

  it("labels the dialog from the heading unless aria-label or aria-labelledby is set", async () => {
    const labelled = defineComponent({
      setup() {
        return () =>
          h(Popover, { defaultOpen: true }, () => [
            h(Button, () => "Open"),
            h(Popover.Content, () =>
              h(Popover.Dialog, { "aria-label": "Preview" }, () => [
                h(Popover.Heading, () => "Heading"),
              ]),
            ),
          ]);
      },
    });
    const labelledWrapper = mount(labelled, { attachTo: document.body });
    await nextTick();
    const labelledDialog = query("popover-dialog") as HTMLElement;
    expect(labelledDialog.getAttribute("aria-label")).toBe("Preview");
    expect(labelledDialog.hasAttribute("aria-labelledby")).toBe(false);
    expect(query("popover-heading")!.hasAttribute("id")).toBe(false);
    labelledWrapper.unmount();
    document.body.replaceChildren();

    const explicit = defineComponent({
      setup() {
        return () =>
          h(Popover, { defaultOpen: true }, () => [
            h(Button, () => "Open"),
            h(Popover.Content, () =>
              h(Popover.Dialog, { "aria-labelledby": "external-label" }, () => [
                h(Popover.Heading, () => "Heading"),
              ]),
            ),
          ]);
      },
    });
    const explicitWrapper = mount(explicit, { attachTo: document.body });
    await nextTick();
    const explicitDialog = query("popover-dialog") as HTMLElement;
    const explicitHeading = query("popover-heading") as HTMLElement;
    expect(explicitDialog.getAttribute("aria-labelledby")).toBe("external-label");
    expect(explicitHeading.id).not.toBe("external-label");
    expect(explicitHeading.id).not.toBe("");
    explicitWrapper.unmount();
    document.body.replaceChildren();

    const bare = defineComponent({
      setup() {
        return () =>
          h(Popover, { defaultOpen: true }, () => [
            h(Button, () => "Open"),
            h(Popover.Content, () => h(Popover.Dialog, () => h("p", () => "Body"))),
          ]);
      },
    });
    const bareWrapper = mount(bare, { attachTo: document.body });
    await nextTick();
    expect(query("popover-dialog")!.hasAttribute("aria-labelledby")).toBe(false);
    bareWrapper.unmount();
  });

  it("does not restore the trigger when focus has moved elsewhere", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Popover, () => [
            h(Button, () => "Open popover"),
            h(Popover.Content, () =>
              h(Popover.Dialog, () => h(Popover.Heading, () => "Popover heading")),
            ),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    const trigger = wrapper.get("button").element as HTMLButtonElement;
    trigger.focus();
    pointerClick(trigger);
    await nextTick();
    await flushPromises();

    const other = document.createElement("button");
    other.type = "button";
    other.textContent = "Other";
    document.body.append(other);
    other.focus();

    const restore = vi.spyOn(trigger, "focus");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    finishExit();
    await nextTick();
    await flushPromises();
    await nextFrame();

    expect(document.activeElement).toBe(other);
    expect(restore).not.toHaveBeenCalled();
    wrapper.unmount();
  });
});
