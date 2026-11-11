import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { describe, expect, it, afterEach } from "vitest";
import { Button } from "../button";
import { Toast, ToastQueue, toast, toastQueue } from "./index";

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

describe("Toast", () => {
  afterEach(() => {
    toastQueue.destroy();
    document.body.innerHTML = "";
  });

  it("renders a toast from toast() with official classes and default indicator", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h("div", [
            h(Toast.Provider, { placement: "bottom" }),
            h(Button, { onPress: () => toast("Event created") }, () => "Show"),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    await flushPromises();
    expect(query("toast-region")!.classList.contains("toast-region--bottom")).toBe(true);
    const toastEl = query("toast")!;
    expect(toastEl.classList.contains("toast")).toBe(true);
    expect(toastEl.classList.contains("toast--default")).toBe(true);
    expect(toastEl.getAttribute("role")).toBe("alertdialog");
    expect(query("toast-title")!.textContent).toBe("Event created");
    expect(query("toast-indicator")!.classList.contains("toast__indicator")).toBe(true);
    expect(query("toast-default-icon")).not.toBeNull();
    expect(query("toast-close-button")).not.toBeNull();
    wrapper.unmount();
  });

  it("supports variants, description, close, and custom queues", async () => {
    const queue = new ToastQueue({ exitDuration: 0, maxVisibleToasts: 2 });
    const Host = defineComponent({
      setup() {
        return () =>
          h("div", [
            h(Toast.Provider, { placement: "top end", queue }),
            h(
              Button,
              {
                onPress: () =>
                  queue.add(
                    {
                      title: "Saved",
                      description: "Draft synced",
                      variant: "success",
                    },
                    { timeout: 0 },
                  ),
              },
              () => "Show",
            ),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    expect(query("toast")!.classList.contains("toast--success")).toBe(true);
    expect(query("toast-region")!.classList.contains("toast-region--top-end")).toBe(true);
    expect(query("toast-description")!.textContent).toBe("Draft synced");
    pointerClick(query("toast-close-button")!);
    await nextTick();
    await flushPromises();
    expect(query("toast")).toBeNull();
    wrapper.unmount();
  });

  it("updates in place and settles toast.promise", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h("div", [
            h(Toast.Provider),
            h(
              Button,
              {
                onPress: () => {
                  toast.promise(Promise.resolve({ name: "Ada" }), {
                    loading: "Loading user...",
                    success: (data: { name: string }) => `Welcome, ${data.name}`,
                    error: "Failed",
                  });
                },
              },
              () => "Go",
            ),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    expect(query("toast-title")!.textContent).toBe("Loading user...");
    await flushPromises();
    await nextTick();
    expect(query("toast-title")!.textContent).toBe("Welcome, Ada");
    expect(query("toast")!.classList.contains("toast--success")).toBe(true);
    wrapper.unmount();
  });
});
