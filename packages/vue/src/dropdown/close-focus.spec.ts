import { flushPromises, mount } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Button } from "../button";
import { Dropdown } from "./index";

/**
 * Official Hero UI 3.2.8 Dropdown popover is a RAC Popover. The same Overlay
 * FocusScope restoreFocus path used by Select returns focus to the trigger
 * when the menu unmounts after a selection, an outside click, or Escape.
 * Escape only closes. focusSafely keeps a pointer close from painting
 * data-focus-visible. A submenu records its menu item as the restore node.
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

function finishExit() {
  const popover = document.querySelector("[data-slot='dropdown-popover']");
  expect(popover).not.toBeNull();
  popover!.dispatchEvent(new Event("animationend"));
}

function dropdownHarness(menuProps: Record<string, unknown> = {}) {
  return defineComponent({
    setup() {
      return () =>
        h(Dropdown, () => [
          h(Dropdown.Trigger, () => h(Button, () => "Menu")),
          h(Dropdown.Popover, () =>
            h(Dropdown.Menu, menuProps, () => [
              h(Dropdown.Item, { id: "new" }, () => "New file"),
              h(Dropdown.Item, { id: "copy" }, () => "Copy link"),
            ]),
          ),
        ]);
    },
  });
}

async function openDropdown(menuProps: Record<string, unknown> = {}) {
  const wrapper = mount(dropdownHarness(menuProps), { attachTo: document.body });
  const trigger = wrapper.get("button").element as HTMLButtonElement;
  pointerClick(trigger);
  await settleOpen();
  expect(document.querySelector("[data-slot='dropdown-popover']")).not.toBeNull();
  return { wrapper, trigger };
}

describe("Dropdown close focus", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it("focuses the trigger without a focus ring after a pointer item click", async () => {
    const { wrapper, trigger } = await openDropdown();
    const focus = vi.spyOn(trigger, "focus");
    const item = document.querySelector("[data-slot='menu-item']") as HTMLElement;

    pointerClick(item);
    await nextTick();
    await nextFrame();

    expect(document.querySelector("[data-slot='dropdown-popover']")).not.toBeNull();
    expect(document.activeElement).not.toBe(trigger);
    expect(focus).not.toHaveBeenCalled();

    finishExit();
    await nextTick();
    expect(focus).not.toHaveBeenCalled();

    await nextFrame();
    await nextTick();

    expect(document.querySelector("[data-slot='dropdown-popover']")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(trigger.hasAttribute("data-focus-visible")).toBe(false);
    expect(focus.mock.calls).toEqual([[{ preventScroll: true }]]);
    wrapper.unmount();
  });

  it("focuses the trigger with data-focus-visible after ArrowDown and Enter", async () => {
    const { wrapper, trigger } = await openDropdown();
    const menu = document.querySelector("[data-slot='dropdown-menu']") as HTMLElement;

    keydown(menu, "ArrowDown");
    await nextTick();
    keydown(menu, "Enter");
    await nextTick();

    finishExit();
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute("data-focus-visible")).toBe("true");
    wrapper.unmount();
  });

  it("restores the trigger after a single-selection item click", async () => {
    const { wrapper, trigger } = await openDropdown({ selectionMode: "single" });
    const item = document.querySelector("[data-slot='menu-item']") as HTMLElement;

    pointerClick(item);
    await nextTick();
    finishExit();
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(trigger);
    expect(trigger.hasAttribute("data-focus-visible")).toBe(false);
    wrapper.unmount();
  });

  it("restores the trigger after an outside click that leaves focus on body", async () => {
    const { wrapper, trigger } = await openDropdown();
    const outside = document.createElement("div");
    document.body.append(outside);

    outside.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }));
    await nextTick();
    finishExit();
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(trigger);
    expect(trigger.hasAttribute("data-focus-visible")).toBe(false);
    wrapper.unmount();
    outside.remove();
  });

  it("leaves focus on another control clicked outside the menu", async () => {
    const { wrapper, trigger } = await openDropdown();
    const other = document.createElement("button");
    other.type = "button";
    other.textContent = "Other";
    document.body.append(other);
    other.focus();

    other.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }));
    await nextTick();
    finishExit();
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.activeElement).toBe(other);
    expect(document.activeElement).not.toBe(trigger);
    wrapper.unmount();
    other.remove();
  });

  it("does not focus the trigger on Escape until the menu unmounts", async () => {
    const { wrapper, trigger } = await openDropdown();
    const focus = vi.spyOn(trigger, "focus");

    keydown(document, "Escape");
    await nextTick();

    expect(document.querySelector("[data-slot='dropdown-popover']")).not.toBeNull();
    expect(focus).not.toHaveBeenCalled();

    finishExit();
    await nextTick();
    expect(focus).not.toHaveBeenCalled();

    await nextFrame();
    await nextTick();

    expect(document.querySelector("[data-slot='dropdown-popover']")).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute("data-focus-visible")).toBe("true");
    expect(focus.mock.calls).toEqual([[{ preventScroll: true }]]);
    wrapper.unmount();
  });

  it("Escape closes only the submenu and restores its menu item after unmount", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Dropdown, () => [
              h(Dropdown.Trigger, () => h(Button, () => "Menu")),
              h(Dropdown.Popover, () =>
                h(Dropdown.Menu, () => [
                  h(Dropdown.SubmenuTrigger, () => [
                    h(Dropdown.Item, { id: "share", textValue: "Share" }, () => "Share"),
                    h(Dropdown.Popover, () =>
                      h(Dropdown.Menu, () => [
                        h(Dropdown.Item, { id: "mail", textValue: "Mail" }, () => "Mail"),
                      ]),
                    ),
                  ]),
                ]),
              ),
            ]);
        },
      }),
      { attachTo: document.body },
    );
    pointerClick(wrapper.get("button").element);
    await settleOpen();

    const rootMenu = document.querySelector("[data-slot='dropdown-menu']") as HTMLElement;
    keydown(rootMenu, "ArrowDown");
    await nextTick();
    const item = document.querySelector("[data-slot='menu-item']") as HTMLElement;
    expect(document.activeElement).toBe(item);

    keydown(item, "ArrowRight");
    await settleOpen();
    expect(document.querySelectorAll("[data-slot='dropdown-popover']")).toHaveLength(2);

    keydown(document, "Escape");
    await nextTick();
    const exiting = document.querySelector("[data-slot='dropdown-popover'][data-exiting='true']");
    expect(exiting).not.toBeNull();
    expect(document.querySelectorAll("[data-slot='dropdown-popover']")).toHaveLength(2);

    exiting!.dispatchEvent(new Event("animationend"));
    await nextTick();
    await flushPromises();
    await nextFrame();
    await nextTick();

    expect(document.querySelectorAll("[data-slot='dropdown-popover']")).toHaveLength(1);
    expect(document.activeElement).toBe(item);
    wrapper.unmount();
  });

  it("does not close or restore the trigger while multiple selection stays open", async () => {
    const { wrapper, trigger } = await openDropdown({ selectionMode: "multiple" });
    const item = document.querySelector("[data-slot='menu-item']") as HTMLElement;

    pointerClick(item);
    await nextTick();
    await flushPromises();
    await nextFrame();

    expect(document.querySelector("[data-slot='dropdown-popover']")).not.toBeNull();
    expect(document.activeElement).not.toBe(trigger);
    wrapper.unmount();
  });
});
