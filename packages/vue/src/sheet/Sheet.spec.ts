import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it, afterEach, beforeEach } from "vitest";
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

function dispatchPointer(
  el: Element,
  type: "pointerdown" | "pointermove" | "pointerup" | "pointercancel",
  x: number,
  y: number,
  timeStamp: number,
) {
  const event = new PointerEvent(type, {
    bubbles: true,
    cancelable: true,
    button: 0,
    pointerId: 1,
    pointerType: "mouse",
    clientX: x,
    clientY: y,
  });
  Object.defineProperty(event, "timeStamp", { value: timeStamp });
  el.dispatchEvent(event);
}

function contentEl() {
  return query("sheet-content") as HTMLElement;
}

function dialogEl() {
  return query("sheet-dialog") as HTMLElement;
}

/** Visible sheet surface. Uses the layout box when the engine has one, otherwise the CSS height that paints it. */
function usedBox(el: HTMLElement, axis: "height" | "width" = "height"): number {
  const client = axis === "height" ? el.clientHeight : el.clientWidth;
  if (client > 0) return client;
  const specified = el.style[axis];
  if (specified.endsWith("px")) return Number.parseFloat(specified);
  if (specified === "100%" && el.parentElement) return usedBox(el.parentElement, axis);
  const grows =
    el.style.flexGrow === "1" || el.style.flex === "1" || el.style.flex.startsWith("1 ");
  const parent = el.parentElement as HTMLElement | null;
  if (grows && parent && (parent.style.display === "flex" || parent.style.display === "inline-flex")) {
    return usedBox(parent, axis);
  }
  return 0;
}

function backdropEl() {
  return query("sheet-backdrop") as HTMLElement;
}

function handleEl() {
  return query("sheet-handle") as HTMLElement;
}

describe("Sheet snap drag", () => {
  const viewport = { width: 1200, height: 800 };
  let restoreWidth: PropertyDescriptor | undefined;
  let restoreHeight: PropertyDescriptor | undefined;

  beforeEach(() => {
    const proto = HTMLElement.prototype;
    if (typeof proto.setPointerCapture !== "function") {
      proto.setPointerCapture = () => {};
      proto.releasePointerCapture = () => {};
      proto.hasPointerCapture = () => false;
    }
    restoreWidth = Object.getOwnPropertyDescriptor(window, "innerWidth");
    restoreHeight = Object.getOwnPropertyDescriptor(window, "innerHeight");
    Object.defineProperty(window, "innerWidth", { configurable: true, value: viewport.width });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: viewport.height });
  });

  afterEach(() => {
    document.body.innerHTML = "";
    if (restoreWidth) Object.defineProperty(window, "innerWidth", restoreWidth);
    if (restoreHeight) Object.defineProperty(window, "innerHeight", restoreHeight);
  });

  function mountSheet(options?: {
    snapPoints?: Array<number | string>;
    placement?: "top" | "bottom" | "left" | "right";
    isDismissable?: boolean;
  }) {
    const isOpen = ref(true);
    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Sheet,
            {
              isOpen: isOpen.value,
              placement: options?.placement ?? "bottom",
              isDismissable: options?.isDismissable ?? true,
              snapPoints: options && "snapPoints" in options ? options.snapPoints : ["148px", "355px"],
              "onUpdate:isOpen": (value: boolean) => {
                isOpen.value = value;
              },
            },
            () => [
              h(Sheet.Trigger, () => h(Button, () => "Open")),
              h(Sheet.Backdrop, () =>
                h(Sheet.Content, () =>
                  h(Sheet.Dialog, () => [
                    h(Sheet.Handle),
                    h(Sheet.CloseTrigger),
                    h(Sheet.Body, () => "Body"),
                  ]),
                ),
              ),
            ],
          );
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    return { wrapper, isOpen };
  }

  async function drag(
    from: { x: number; y: number },
    to: { x: number; y: number },
    elapsed = 1000,
  ) {
    const handle = handleEl();
    dispatchPointer(handle, "pointerdown", from.x, from.y, 0);
    dispatchPointer(handle, "pointermove", to.x, to.y, elapsed);
    await nextTick();
    return handle;
  }

  async function release(to: { x: number; y: number }, elapsed = 1100) {
    dispatchPointer(handleEl(), "pointerup", to.x, to.y, elapsed);
    await nextTick();
  }

  it("settles an upward handle drag on the next snap instead of keeping the first height", async () => {
    const { wrapper, isOpen } = mountSheet();
    await nextTick();
    expect(contentEl().style.height).toBe("148px");

    const from = { x: 200, y: 500 };
    const to = { x: 200, y: 340 };
    await drag(from, to);
    expect(contentEl().style.height).toBe("308px");
    expect(handleEl().hasAttribute("data-dragging")).toBe(true);

    await release(to);
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("355px");
    expect(usedBox(dialogEl())).toBe(355);
    expect(usedBox(dialogEl())).toBeGreaterThanOrEqual(usedBox(contentEl()));
    expect(handleEl().hasAttribute("data-dragging")).toBe(false);
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);
    expect(backdropEl().style.opacity).toBe("0");
    wrapper.unmount();
  });

  it("expands to the viewport after the last detent and fades the backdrop in", async () => {
    const { wrapper, isOpen } = mountSheet();
    await nextTick();
    await drag({ x: 200, y: 500 }, { x: 200, y: 340 });
    await release({ x: 200, y: 340 });
    expect(contentEl().style.height).toBe("355px");

    const from = { x: 200, y: 500 };
    const mid = { x: 200, y: 277 };
    await drag(from, mid);
    const fade = Number(backdropEl().style.opacity);
    expect(fade).toBeGreaterThan(0.4);
    expect(fade).toBeLessThan(0.6);
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);

    await release(mid);
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("800px");
    expect(usedBox(dialogEl())).toBe(800);
    expect(usedBox(dialogEl())).toBeGreaterThanOrEqual(usedBox(contentEl()));
    expect(contentEl().hasAttribute("data-expanded")).toBe(true);
    expect(Number(backdropEl().style.opacity)).toBe(1);
    wrapper.unmount();
  });

  it("snaps downward to the previous detent, and only a deeper pull dismisses", async () => {
    const { wrapper, isOpen } = mountSheet();
    await nextTick();
    await drag({ x: 200, y: 500 }, { x: 200, y: 340 });
    await release({ x: 200, y: 340 });
    expect(contentEl().style.height).toBe("355px");

    await drag({ x: 200, y: 200 }, { x: 200, y: 360 });
    await release({ x: 200, y: 360 });
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("148px");

    await drag({ x: 200, y: 200 }, { x: 200, y: 260 });
    await release({ x: 200, y: 260 });
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("148px");

    await drag({ x: 200, y: 200 }, { x: 200, y: 400 });
    await release({ x: 200, y: 400 });
    expect(isOpen.value).toBe(false);
    wrapper.unmount();
  });

  it("advances one detent on a fast flick even when the release is closer to the current snap", async () => {
    const { wrapper, isOpen } = mountSheet();
    await nextTick();
    await drag({ x: 80, y: 400 }, { x: 80, y: 370 }, 20);
    await release({ x: 80, y: 370 }, 21);
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("355px");
    wrapper.unmount();
  });

  it("can pass through an intermediate detent in one long drag", async () => {
    const { wrapper } = mountSheet({ snapPoints: ["148px", "355px", "520px"] });
    await nextTick();
    expect(contentEl().style.height).toBe("148px");
    await drag({ x: 40, y: 700 }, { x: 40, y: 280 }, 2000);
    await release({ x: 40, y: 280 }, 2200);
    expect(contentEl().style.height).toBe("520px");
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);
    wrapper.unmount();
  });

  it("resolves a percentage snap against the viewport and keeps a trailing full-height sentinel implicit", async () => {
    const { wrapper } = mountSheet({ snapPoints: ["100px", "50%", 1] });
    await nextTick();
    expect(contentEl().style.height).toBe("100px");
    await drag({ x: 20, y: 500 }, { x: 20, y: 250 });
    await release({ x: 20, y: 250 });
    expect(contentEl().style.height).toBe("400px");
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);
    wrapper.unmount();
  });

  it("grows a top sheet when the handle is dragged away from the top edge", async () => {
    const { wrapper } = mountSheet({ placement: "top" });
    await nextTick();
    expect(contentEl().style.height).toBe("148px");
    await drag({ x: 100, y: 40 }, { x: 100, y: 200 });
    await release({ x: 100, y: 200 });
    expect(contentEl().style.height).toBe("355px");
    wrapper.unmount();
  });

  it("grows a left sheet's width when the handle is dragged toward the right", async () => {
    const { wrapper } = mountSheet({ placement: "left" });
    await nextTick();
    expect(contentEl().style.width).toBe("148px");
    expect(contentEl().style.height).toBe("100%");
    await drag({ x: 40, y: 100 }, { x: 200, y: 100 });
    await release({ x: 200, y: 100 });
    expect(contentEl().style.width).toBe("355px");
    expect(contentEl().style.height).toBe("100%");
    expect((query("sheet-overlay") as HTMLElement).style.position).toBe("fixed");
    wrapper.unmount();
  });

  it("lets a non-dismissable sheet move between snaps without closing", async () => {
    const { wrapper, isOpen } = mountSheet({ isDismissable: false });
    await nextTick();
    await drag({ x: 100, y: 500 }, { x: 100, y: 340 });
    await release({ x: 100, y: 340 });
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("355px");

    await drag({ x: 100, y: 100 }, { x: 100, y: 500 });
    await release({ x: 100, y: 500 });
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("148px");
    wrapper.unmount();
  });

  it("returns to the drag-start detent when the pointer is cancelled", async () => {
    const { wrapper } = mountSheet();
    await nextTick();
    await drag({ x: 100, y: 500 }, { x: 100, y: 340 });
    expect(contentEl().style.height).toBe("308px");
    dispatchPointer(handleEl(), "pointercancel", 100, 340, 1200);
    await nextTick();
    expect(contentEl().style.height).toBe("148px");
    expect(handleEl().hasAttribute("data-dragging")).toBe(false);
    wrapper.unmount();
  });

  it("reopens at the first snap after a close", async () => {
    const { wrapper, isOpen } = mountSheet();
    await nextTick();
    await drag({ x: 100, y: 500 }, { x: 100, y: 340 });
    await release({ x: 100, y: 340 });
    expect(contentEl().style.height).toBe("355px");

    pointerClick(query("sheet-close-trigger")!);
    await nextTick();
    expect(isOpen.value).toBe(false);

    isOpen.value = true;
    await nextTick();
    expect(contentEl().style.height).toBe("148px");
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);
    wrapper.unmount();
  });

  it("still closes from Escape and keeps the no-snap handle dismiss threshold", async () => {
    const snapped = mountSheet();
    await nextTick();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await nextTick();
    expect(snapped.isOpen.value).toBe(false);
    snapped.wrapper.unmount();

    const plain = mountSheet({ snapPoints: undefined });
    await nextTick();
    expect(contentEl().style.height).toBe("");
    await drag({ x: 20, y: 100 }, { x: 20, y: 140 });
    await release({ x: 20, y: 140 });
    expect(plain.isOpen.value).toBe(true);

    await drag({ x: 20, y: 100 }, { x: 20, y: 160 });
    await release({ x: 20, y: 160 });
    expect(plain.isOpen.value).toBe(false);
    plain.wrapper.unmount();
  });

  it("clears an in-progress drag when the sheet unmounts", async () => {
    const { wrapper } = mountSheet();
    await nextTick();
    dispatchPointer(handleEl(), "pointerdown", 80, 400, 0);
    expect(() => wrapper.unmount()).not.toThrow();
  });
});
