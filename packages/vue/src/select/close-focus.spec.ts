import { flushPromises, mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ListBox } from "../list-box";
import { Select } from "./index";

/**
 * Official Hero UI 3.2.8 Select popover is a RAC Popover. RAC Overlay wraps it
 * in FocusScope with restoreFocus. Unmount restore runs in requestAnimationFrame
 * and only when document.activeElement is body, via focusSafely. Escape only
 * closes; it does not focus the trigger in the keydown handler. Pointer
 * selection must focus the trigger without data-focus-visible. ArrowDown+Enter
 * must set data-focus-visible="true".
 */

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

function keydown(target: EventTarget, key: string) {
  target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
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

async function settleOpen() {
  await nextTick();
  await flushPromises();
  await nextFrame();
  await nextFrame();
}

function finishExit(slot: string) {
  const popover = document.querySelector(`[data-slot='${slot}']`);
  expect(popover).not.toBeNull();
  popover!.dispatchEvent(new Event("animationend"));
}

function selectHarness(extra: Record<string, unknown> = {}) {
  return defineComponent({
    setup() {
      return () =>
        h(Select, extra, () => [
          h(Select.Trigger, () => [h(Select.Value, () => "State"), h(Select.Indicator)]),
          h(Select.Popover, () =>
            h(ListBox, { "aria-label": "State" }, () => [
              h(ListBox.Item, { id: "florida", textValue: "Florida" }, () => "Florida"),
              h(ListBox.Item, { id: "california", textValue: "California" }, () => "California"),
              h(ListBox.Item, { id: "texas", textValue: "Texas" }, () => "Texas"),
            ]),
          ),
        ]);
    },
  });
}

async function openSelect(extra: Record<string, unknown> = {}) {
  const wrapper = mount(selectHarness(extra), { attachTo: document.body });
  const trigger = wrapper.get("[data-slot='select-trigger']").element as HTMLButtonElement;
  pointerClick(trigger);
  await settleOpen();
  expect(document.querySelector("[data-slot='select-popover']")).not.toBeNull();
  return { wrapper, trigger };
}

describe("Select close focus", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it("focuses the trigger without a focus ring after a pointer option click", async () => {
    const { wrapper, trigger } = await openSelect();
    const focus = vi.spyOn(trigger, "focus");
    const option = document.querySelector("[data-slot='list-box-item']") as HTMLElement;

    pointerClick(option);
    await nextTick();
    await nextFrame();

    expect(document.querySelector("[data-slot='select-popover']")).not.toBeNull();
    expect(document.activeElement).not.toBe(trigger);
    expect(focus).not.toHaveBeenCalled();

    finishExit("select-popover");
    await nextTick();
    expect(focus).not.toHaveBeenCalled();

    await nextFrame();
    await nextTick();

    expect(document.querySelector("[data-slot='select-popover']")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(trigger.hasAttribute("data-focus-visible")).toBe(false);
    expect(focus.mock.calls).toEqual([[{ preventScroll: true }]]);
    wrapper.unmount();
  });

  it("focuses the trigger with data-focus-visible after ArrowDown and Enter", async () => {
    const { wrapper, trigger } = await openSelect();
    const list = document.querySelector("[data-slot='list-box']") as HTMLElement;

    keydown(list, "ArrowDown");
    await nextTick();
    keydown(list, "Enter");
    await nextTick();

    finishExit("select-popover");
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute("data-focus-visible")).toBe("true");
    wrapper.unmount();
  });

  it("restores the trigger after an outside click that leaves focus on body", async () => {
    const { wrapper, trigger } = await openSelect();
    const outside = document.createElement("div");
    document.body.append(outside);

    outside.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }));
    await nextTick();
    finishExit("select-popover");
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(trigger);
    expect(trigger.hasAttribute("data-focus-visible")).toBe(false);
    wrapper.unmount();
    outside.remove();
  });

  it("leaves focus on another control clicked outside the popover", async () => {
    const { wrapper, trigger } = await openSelect();
    const other = document.createElement("button");
    other.type = "button";
    other.textContent = "Other";
    document.body.append(other);
    other.focus();

    other.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }));
    await nextTick();
    finishExit("select-popover");
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(other);
    expect(document.activeElement).not.toBe(trigger);
    wrapper.unmount();
    other.remove();
  });

  it("does not focus the trigger on Escape until the popover unmounts", async () => {
    const { wrapper, trigger } = await openSelect();
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, "Escape");
    await nextTick();

    expect(document.querySelector("[data-slot='select-popover']")).not.toBeNull();
    expect(focus).not.toHaveBeenCalled();
    expect(document.activeElement).not.toBe(trigger);

    finishExit("select-popover");
    await nextTick();
    expect(focus).not.toHaveBeenCalled();

    await nextFrame();
    await nextTick();

    expect(document.querySelector("[data-slot='select-popover']")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute("data-focus-visible")).toBe("true");
    expect(focus.mock.calls).toEqual([[{ preventScroll: true }]]);
    wrapper.unmount();
  });

  it("does not steal focus on Escape when another control is focused before the restore frame", async () => {
    const { wrapper, trigger } = await openSelect();
    const other = document.createElement("button");
    other.type = "button";
    other.textContent = "Other";
    document.body.append(other);

    keydown(document, "Escape");
    await nextTick();
    finishExit("select-popover");
    await nextTick();
    await flushPromises();
    other.focus();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(other);
    expect(document.activeElement).not.toBe(trigger);
    wrapper.unmount();
    other.remove();
  });

  it("restores the element focused when the popover opened, not the trigger", async () => {
    const open = ref(false);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              Select,
              {
                isOpen: open.value,
                "onUpdate:isOpen": (value: boolean) => {
                  open.value = value;
                },
              },
              () => [
                h(Select.Trigger, () => [h(Select.Value, () => "State"), h(Select.Indicator)]),
                h(Select.Popover, () =>
                  h(ListBox, { "aria-label": "State" }, () => [
                    h(ListBox.Item, { id: "florida", textValue: "Florida" }, () => "Florida"),
                  ]),
                ),
              ],
            );
        },
      }),
      { attachTo: document.body },
    );
    const other = document.createElement("button");
    other.type = "button";
    other.textContent = "Keeper";
    document.body.append(other);
    other.focus();

    open.value = true;
    await settleOpen();

    const trigger = wrapper.get("[data-slot='select-trigger']").element as HTMLButtonElement;
    expect(document.querySelector("[data-slot='list-box']")).not.toBeNull();
    expect(document.activeElement).not.toBe(other);

    keydown(document, "Escape");
    await nextTick();
    finishExit("select-popover");
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(other);
    expect(document.activeElement).not.toBe(trigger);
    wrapper.unmount();
    other.remove();
  });

  it("restores the trigger when a default-open select closes on Escape", async () => {
    const wrapper = mount(selectHarness({ defaultOpen: true }), { attachTo: document.body });
    await settleOpen();
    const trigger = wrapper.get("[data-slot='select-trigger']").element as HTMLButtonElement;
    expect(document.querySelector("[data-slot='select-popover']")).not.toBeNull();

    keydown(document, "Escape");
    await nextTick();
    finishExit("select-popover");
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.querySelector("[data-slot='select-popover']")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    wrapper.unmount();
  });

  it("does not close or restore the trigger while multiple selection stays open", async () => {
    const { wrapper, trigger } = await openSelect({ selectionMode: "multiple" });
    const option = document.querySelector("[data-slot='list-box-item']") as HTMLElement;

    pointerClick(option);
    await nextTick();
    await flushPromises();
    await nextFrame();

    expect(document.querySelector("[data-slot='select-popover']")).not.toBeNull();
    expect(document.activeElement).not.toBe(trigger);
    wrapper.unmount();
  });
});
