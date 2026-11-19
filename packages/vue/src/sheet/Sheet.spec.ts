import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it, afterEach } from "vitest";
import { Button } from "../button";
import { Sheet } from "./index";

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

describe("Sheet", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("opens from Sheet.Trigger and applies official classes and data attributes", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Sheet, { placement: "bottom", snapPoints: ["148px", "355px"] }, () => [
            h(Sheet.Trigger, () => h(Button, { variant: "secondary" }, () => "Open Sheet")),
            h(Sheet.Backdrop, () =>
              h(Sheet.Content, { class: "mx-auto max-w-[420px]" }, () =>
                h(Sheet.Dialog, () => [
                  h(Sheet.Handle),
                  h(Sheet.CloseTrigger),
                  h(Sheet.Header, () => h(Sheet.Heading, () => "Sheet Title")),
                  h(Sheet.Body, () => h("p", () => "Body")),
                  h(Sheet.Footer, () => h(Sheet.Close, () => h(Button, () => "Done"))),
                ]),
              ),
            ),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    await flushPromises();
    expect(query("sheet-overlay")!.classList.contains("sheet__overlay")).toBe(true);
    expect(query("sheet-backdrop")!.classList.contains("sheet__backdrop")).toBe(true);
    const content = query("sheet-content")!;
    expect(content.classList.contains("sheet__content--bottom")).toBe(true);
    expect(content.getAttribute("data-placement")).toBe("bottom");
    expect(content.hasAttribute("data-snap-points")).toBe(true);
    expect((content as HTMLElement).style.height).toBe("148px");
    expect(query("sheet-dialog")!.getAttribute("role")).toBe("dialog");
    expect(query("sheet-heading")!.textContent).toBe("Sheet Title");
    expect(query("sheet-handle")!.getAttribute("aria-hidden")).toBe("true");
    expect(query("sheet-handle-bar")).not.toBeNull();
    wrapper.unmount();
  });

  it("closes via Sheet.Close and CloseTrigger", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Sheet, () => [
            h(Sheet.Trigger, () => h(Button, () => "Open")),
            h(Sheet.Backdrop, () =>
              h(Sheet.Content, () =>
                h(Sheet.Dialog, () => [
                  h(Sheet.CloseTrigger),
                  h(Sheet.Footer, () => h(Sheet.Close, () => h(Button, () => "Done"))),
                ]),
              ),
            ),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    pointerClick(wrapper.get("button").element);
    await nextTick();
    pointerClick(query("sheet-close-trigger")!);
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("sheet-overlay")).toBeNull();

    pointerClick(wrapper.get("button").element);
    await nextTick();
    const done = Array.from(document.querySelectorAll("button")).find((el) => el.textContent === "Done")!;
    pointerClick(done);
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("sheet-overlay")).toBeNull();
    wrapper.unmount();
  });

  it("supports controlled isOpen, isDetached, and NestedRoot", async () => {
    const Host = defineComponent({
      setup() {
        const isOpen = ref(true);
        return () =>
          h("div", [
            h(Button, { onPress: () => (isOpen.value = !isOpen.value) }, () => "Toggle"),
            h(Sheet, {
              isOpen: isOpen.value,
              isDetached: true,
              placement: "right",
              "onUpdate:isOpen": (value: boolean) => (isOpen.value = value),
            }, () =>
              h(Sheet.Backdrop, () =>
                h(Sheet.Content, () =>
                  h(Sheet.Dialog, () => [
                    h(Sheet.Heading, () => "Parent"),
                    h(Sheet.Body, () =>
                      h(Sheet.NestedRoot, () => [
                        h(Sheet.Trigger, () => h(Button, () => "Open Nested")),
                        h(Sheet.Backdrop, () =>
                          h(Sheet.Content, () =>
                            h(Sheet.Dialog, () => h(Sheet.Heading, () => "Nested")),
                          ),
                        ),
                      ]),
                    ),
                  ]),
                ),
              ),
            ),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    await nextTick();
    const content = query("sheet-content")!;
    expect(content.hasAttribute("data-detached")).toBe(true);
    expect(content.getAttribute("data-placement")).toBe("right");
    const nestedTrigger = Array.from(document.querySelectorAll("button")).find(
      (el) => el.textContent === "Open Nested",
    )!;
    pointerClick(nestedTrigger);
    await nextTick();
    const headings = Array.from(document.querySelectorAll("[data-slot='sheet-heading']"));
    expect(headings.map((el) => el.textContent)).toContain("Nested");
    expect(query("sheet-content")!.hasAttribute("data-has-descendants")).toBe(true);
    expect(document.body.style.overflow).toBe("hidden");
    wrapper.unmount();
  });

  it("unlocks page scroll when closed content is still mounted, and nested sheets do not re-lock", async () => {
    const parentOpen = ref(true);
    const nestedOpen = ref(false);
    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Sheet,
            {
              isOpen: parentOpen.value,
              "onUpdate:isOpen": (value: boolean) => (parentOpen.value = value),
            },
            () =>
              h(Sheet.Backdrop, () =>
                h(Sheet.Content, () =>
                  h(Sheet.Dialog, () =>
                    h(Sheet.Body, () =>
                      h(
                        Sheet.NestedRoot,
                        {
                          isOpen: nestedOpen.value,
                          "onUpdate:isOpen": (value: boolean) => (nestedOpen.value = value),
                        },
                        () =>
                          h(Sheet.Backdrop, () =>
                            h(Sheet.Content, () => h(Sheet.Dialog, () => h(Sheet.Heading, () => "Nested"))),
                          ),
                      ),
                    ),
                  ),
                ),
              ),
          );
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    await nextTick();
    expect(document.body.style.overflow).toBe("hidden");

    nestedOpen.value = true;
    await nextTick();
    expect(document.querySelectorAll("[data-slot='sheet-overlay']")).toHaveLength(2);
    expect(document.body.style.overflow).toBe("hidden");

    nestedOpen.value = false;
    await nextTick();
    expect(document.body.style.overflow).toBe("hidden");

    parentOpen.value = false;
    await nextTick();
    const overlays = document.querySelectorAll("[data-slot='sheet-overlay']");
    expect(overlays.length).toBeGreaterThan(0);
    expect(overlays[0].hasAttribute("data-closed")).toBe(true);
    expect(document.body.style.overflow).toBe("");
    wrapper.unmount();
  });
});
