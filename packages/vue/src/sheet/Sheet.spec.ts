import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick, onUnmounted, ref } from "vue";
import { describe, expect, it, afterEach, beforeEach } from "vitest";
import { Button } from "../button";
import { Modal } from "../modal";
import { Sheet } from "./index";

const installedStyles = readFileSync(
  join(dirname(createRequire(import.meta.url).resolve("@heroui/styles/package.json")), "dist/heroui.min.css"),
  "utf8",
);

/** Rules taken from the installed @heroui/styles 3.2.9 bundle, not a local rewrite. */
function officialSheetStackCss() {
  const overlayAt = installedStyles.indexOf(".sheet__overlay{z-index:var(--z-index-overlay)}");
  const contentAt = installedStyles.indexOf(".sheet__content{", overlayAt);
  const sheetRules = overlayAt >= 0 && contentAt > overlayAt ? installedStyles.slice(overlayAt, contentAt) : "";
  const modalAt = installedStyles.indexOf(".modal__backdrop{z-index:var(--z-index-overlay)");
  const modalEnd = modalAt >= 0 ? installedStyles.indexOf("}", modalAt) : -1;
  const modalRule = modalAt >= 0 && modalEnd > modalAt ? installedStyles.slice(modalAt, modalEnd + 1) : "";
  const blur = installedStyles.match(/--blur-sm:([^;}]+)/)?.[1] ?? "";
  return { sheetRules, modalRule, blur };
}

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
    const overlay = query("sheet-overlay")!;
    expect(overlay.classList.contains("sheet__overlay")).toBe(true);
    expect(overlay.getAttribute("data-position")).toBe("bottom");
    expect((overlay as HTMLElement).style.position).toBe("fixed");
    expect(overlay.hasAttribute("hidden")).toBe(false);
    expect(overlay.hasAttribute("inert")).toBe(false);
    expect(wrapper.get("button").attributes("aria-expanded")).toBe("true");
    const backdrop = query("sheet-backdrop")!;
    expect(backdrop.classList.contains("sheet__backdrop")).toBe(true);
    expect(backdrop.getAttribute("data-position")).toBe("bottom");
    const content = query("sheet-content")!;
    expect(content.classList.contains("sheet__content--bottom")).toBe(true);
    expect(content.getAttribute("data-placement")).toBe("bottom");
    expect(content.getAttribute("data-position")).toBe("bottom");
    expect(content.hasAttribute("data-snap-points")).toBe(true);
    expect((content as HTMLElement).style.height).toBe("148px");
    expect(query("sheet-dialog")!.getAttribute("role")).toBe("dialog");
    expect(query("sheet-heading")!.textContent).toBe("Sheet Title");
    expect(query("sheet-handle")!.getAttribute("aria-hidden")).toBe("true");
    expect(query("sheet-handle-bar")).not.toBeNull();
    wrapper.unmount();
  });

  it("sets visual viewport and Sheet keyboard spacer variables and tracks viewport changes", async () => {
    const original = Object.getOwnPropertyDescriptor(window, "visualViewport");
    const listeners = new Map<string, Set<EventListener>>();
    const viewport = {
      width: 390,
      height: 520,
      addEventListener(type: string, listener: EventListener) {
        if (!listeners.has(type)) listeners.set(type, new Set());
        listeners.get(type)!.add(listener);
      },
      removeEventListener(type: string, listener: EventListener) {
        listeners.get(type)?.delete(listener);
      },
      dispatchEvent(type: string) {
        listeners.get(type)?.forEach((listener) => listener(new Event(type)));
      },
    };
    Object.defineProperty(window, "visualViewport", {
      value: viewport,
      configurable: true,
    });
    try {
      const wrapper = mount(
        defineComponent({
          setup() {
            return () =>
              h(Sheet, { defaultOpen: true }, () => [
                h(Sheet.Backdrop, () =>
                  h(Sheet.Content, () =>
                    h(Sheet.Dialog, () => [h(Sheet.Body, () => "Body")]),
                  ),
                ),
              ]);
          },
        }),
        { attachTo: document.body },
      );
      await nextTick();
      const overlay = query("sheet-overlay") as HTMLElement;
      expect(overlay.style.getPropertyValue("--visual-viewport-width")).toBe("390px");
      expect(overlay.style.getPropertyValue("--visual-viewport-height")).toBe("520px");
      expect(overlay.style.getPropertyValue("--page-width")).not.toBe("");
      expect(overlay.style.getPropertyValue("--page-height")).not.toBe("");
      expect(overlay.style.getPropertyValue("--sheet-scroll-padding-x")).toBe(
        "calc(100vw - var(--visual-viewport-width))",
      );
      expect(overlay.style.getPropertyValue("--sheet-scroll-padding-y")).toBe(
        "calc(100dvh - var(--visual-viewport-height))",
      );
      expect(installedStyles).toContain(
        ".sheet__dialog:after{height:var(--sheet-scroll-padding-y,0px)",
      );
      viewport.height = 340;
      viewport.dispatchEvent("resize");
      await nextTick();
      expect(overlay.style.getPropertyValue("--visual-viewport-height")).toBe("340px");
      wrapper.unmount();
      expect(listeners.get("resize")?.size ?? 0).toBe(0);
    } finally {
      if (original) Object.defineProperty(window, "visualViewport", original);
      else delete (window as { visualViewport?: unknown }).visualViewport;
    }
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
    expect(content.getAttribute("data-position")).toBe("right");
    expect(query("sheet-overlay")!.getAttribute("data-position")).toBe("right");
    expect(query("sheet-backdrop")!.getAttribute("data-position")).toBe("right");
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

  it("retains the closed sheet after the exit hold when isExiting is set", async () => {
    const isOpen = ref(true);
    const retain = ref(true);
    let cleanups = 0;
    const Marker = defineComponent({
      setup(_props, { slots }) {
        onUnmounted(() => {
          cleanups += 1;
        });
        return () => slots.default?.();
      },
    });
    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Sheet,
            {
              isOpen: isOpen.value,
              placement: "left",
              "onUpdate:isOpen": (value: boolean) => (isOpen.value = value),
            },
            () =>
              h(Sheet.Backdrop, { isExiting: retain.value }, () =>
                h(Sheet.Content, () =>
                  h(Sheet.Dialog, () =>
                    h(Sheet.Body, () =>
                      h(Marker, () => h("input", { "aria-label": "Retained input" })),
                    ),
                  ),
                ),
              ),
          );
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    await nextTick();
    const input = document.querySelector("input") as HTMLInputElement;
    input.value = "Preserved value";
    const overlay = query("sheet-overlay") as HTMLElement;

    isOpen.value = false;
    await nextTick();
    expect(overlay.isConnected).toBe(true);
    expect(overlay.hasAttribute("data-closed")).toBe(true);
    expect(overlay.hasAttribute("data-exiting")).toBe(true);
    expect(overlay.hasAttribute("inert")).toBe(true);
    expect(overlay.hasAttribute("hidden")).toBe(false);
    expect(overlay.getAttribute("data-position")).toBe("left");
    expect(overlay.getAttribute("data-stack-index")).toBe("0");
    expect(document.body.style.overflow).toBe("");
    expect(cleanups).toBe(0);

    await new Promise((resolve) => setTimeout(resolve, 320));
    expect(input.isConnected).toBe(true);
    expect(input.value).toBe("Preserved value");
    expect(overlay.isConnected).toBe(true);
    expect(overlay.hasAttribute("hidden")).toBe(true);
    expect(overlay.style.display).toBe("none");
    expect(overlay.hasAttribute("inert")).toBe(true);
    expect(overlay.hasAttribute("data-closed")).toBe(true);
    expect(overlay.hasAttribute("data-exiting")).toBe(false);
    expect(overlay.hasAttribute("data-stack-index")).toBe(false);
    expect(query("sheet-backdrop")!.hasAttribute("data-stack-index")).toBe(false);
    expect(query("sheet-content")!.getAttribute("data-position")).toBe("left");
    expect(document.body.style.overflow).toBe("");
    expect(cleanups).toBe(0);

    isOpen.value = true;
    await nextTick();
    expect(document.querySelector("input")).toBe(input);
    expect(input.value).toBe("Preserved value");
    expect(overlay.hasAttribute("hidden")).toBe(false);
    expect(overlay.style.display).toBe("flex");
    expect(overlay.hasAttribute("inert")).toBe(false);
    expect(overlay.hasAttribute("data-closed")).toBe(false);
    expect(overlay.getAttribute("data-stack-index")).toBe("0");
    expect(cleanups).toBe(0);

    isOpen.value = false;
    await nextTick();
    await new Promise((resolve) => setTimeout(resolve, 320));
    expect(input.isConnected).toBe(true);
    retain.value = false;
    await nextTick();
    expect(input.isConnected).toBe(false);
    expect(query("sheet-overlay")).toBeNull();
    expect(cleanups).toBe(1);
    wrapper.unmount();
  });
});

describe("Sheet overlay stack", () => {
  let removeCss: (() => void) | undefined;

  beforeEach(() => {
    const { sheetRules, modalRule, blur } = officialSheetStackCss();
    expect(sheetRules).toContain('.sheet__overlay{z-index:var(--z-index-overlay)}');
    expect(sheetRules).toContain('.sheet__backdrop[data-stack-index="0"].sheet__backdrop--opaque');
    expect(sheetRules).toContain('.sheet__backdrop[data-stack-index="0"].sheet__backdrop--blur');
    expect(sheetRules).toContain("blur(var(--blur-sm))");
    expect(sheetRules).not.toContain("data-entering");
    expect(sheetRules).not.toContain("data-exiting");
    expect(blur).toBe("8px");
    expect(modalRule).toContain("z-index:var(--z-index-overlay)");
    const style = document.createElement("style");
    style.setAttribute("data-sheet-stack-test", "");
    style.textContent = `
      :root { --z-index-overlay: 100000; --backdrop: #00000080; --background: #fff; --blur-sm: ${blur}; }
      ${sheetRules}
      ${modalRule}
    `;
    document.head.appendChild(style);
    removeCss = () => style.remove();
  });

  afterEach(() => {
    removeCss?.();
    document.body.innerHTML = "";
  });

  function sheetParts(slot: string) {
    return [...document.querySelectorAll(`[data-slot='${slot}']`)] as HTMLElement[];
  }

  function paintsBackdrop(el: HTMLElement) {
    const style = getComputedStyle(el);
    const color = style.backgroundColor.replace(/\s/g, "").toLowerCase();
    const clear = color === "#0000" || color === "#00000000" || color === "transparent" || color === "rgba(0,0,0,0)";
    const filter = style.backdropFilter;
    const blur = /blur\((?!0)/.test(filter);
    return !clear || blur;
  }

  function sheetTree(variant: "opaque" | "blur" | "transparent" = "opaque") {
    return h(Sheet.Backdrop, { variant }, () =>
      h(Sheet.Content, () => h(Sheet.Dialog, () => h(Sheet.Heading, () => "Sheet"))),
    );
  }

  it("numbers the bottom sheet 0 and shares the modal overlay z-index", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h("div", [
            h(Modal, { isOpen: true }, () =>
              h(Modal.Backdrop, () => h(Modal.Dialog, () => h(Modal.Heading, () => "Modal"))),
            ),
            h(Sheet, { isOpen: true }, () => sheetTree("opaque")),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    try {
      await nextTick();
      const overlay = sheetParts("sheet-overlay")[0];
      const backdrop = sheetParts("sheet-backdrop")[0];
      const content = sheetParts("sheet-content")[0];
      const modalBackdrop = document.querySelector("[data-slot='modal-backdrop']") as HTMLElement;

      expect(overlay.getAttribute("data-stack-index")).toBe("0");
      expect(backdrop.getAttribute("data-stack-index")).toBe("0");
      expect(content.getAttribute("data-stack-index")).toBe("0");
      expect(overlay.classList.contains("sheet__overlay")).toBe(true);
      expect(backdrop.classList.contains("sheet__backdrop--opaque")).toBe(true);
      expect(overlay.style.position).toBe("fixed");
      expect(overlay.style.zIndex).toBe("");
      expect(backdrop.style.backgroundColor).toBe("");
      expect(backdrop.style.backdropFilter).toBe("");
      expect(getComputedStyle(overlay).zIndex).toBe("100000");
      expect(getComputedStyle(overlay).zIndex).toBe(getComputedStyle(modalBackdrop).zIndex);
      expect(getComputedStyle(backdrop).backgroundColor).toBe("#00000080");
    } finally {
      wrapper.unmount();
    }
  });

  it("keeps later and nested sheets transparent, including a nested blur sheet", async () => {
    const secondOpen = ref(false);
    const nestedOpen = ref(false);
    const Host = defineComponent({
      setup() {
        return () =>
          h("div", [
            h(Sheet, { isOpen: true }, () =>
              h(Sheet.Backdrop, () =>
                h(Sheet.Content, () =>
                  h(Sheet.Dialog, () =>
                    h(Sheet.Body, () =>
                      h(Sheet.NestedRoot, {
                        isOpen: nestedOpen.value,
                        "onUpdate:isOpen": (value: boolean) => (nestedOpen.value = value),
                      }, () =>
                        h(Sheet.Backdrop, { variant: "blur" }, () =>
                          h(Sheet.Content, () => h(Sheet.Dialog, () => h(Sheet.Heading, () => "Nested"))),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            h(Sheet, {
              isOpen: secondOpen.value,
              "onUpdate:isOpen": (value: boolean) => (secondOpen.value = value),
            }, () => sheetTree("blur")),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    try {
      await nextTick();
      expect(sheetParts("sheet-backdrop").map((el) => el.getAttribute("data-stack-index"))).toEqual(["0"]);

      secondOpen.value = true;
      nestedOpen.value = true;
      await nextTick();
      const backdrops = sheetParts("sheet-backdrop");
      const contents = sheetParts("sheet-content");
      expect(backdrops.map((el) => el.getAttribute("data-stack-index")).sort()).toEqual(["0", "1", "2"]);
      expect(contents.map((el) => el.getAttribute("data-stack-index")).sort()).toEqual(["0", "1", "2"]);
      const bottom = backdrops.find((el) => el.getAttribute("data-stack-index") === "0")!;
      const upper = backdrops.filter((el) => el.getAttribute("data-stack-index") !== "0");
      expect(bottom.classList.contains("sheet__backdrop--opaque")).toBe(true);
      expect(upper).toHaveLength(2);
      expect(upper.every((el) => el.classList.contains("sheet__backdrop--blur"))).toBe(true);
      for (const backdrop of backdrops) {
        expect(backdrop.style.backgroundColor).toBe("");
        expect(backdrop.style.backdropFilter).toBe("");
      }
      expect(getComputedStyle(bottom).backgroundColor).toBe("#00000080");
      for (const backdrop of upper) {
        expect(paintsBackdrop(backdrop)).toBe(false);
      }
    } finally {
      wrapper.unmount();
    }
  });

  it("gives stack index 0 to the first opened sheet and releases it after exit", async () => {
    const firstOpen = ref(false);
    const secondOpen = ref(true);
    const Host = defineComponent({
      setup() {
        return () =>
          h("div", [
            h(Sheet, {
              isOpen: firstOpen.value,
              "onUpdate:isOpen": (value: boolean) => (firstOpen.value = value),
            }, () => sheetTree("opaque")),
            h(Sheet, {
              isOpen: secondOpen.value,
              "onUpdate:isOpen": (value: boolean) => (secondOpen.value = value),
            }, () => sheetTree("blur")),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    try {
      await nextTick();
      expect(sheetParts("sheet-backdrop")).toHaveLength(1);
      expect(sheetParts("sheet-backdrop")[0].getAttribute("data-stack-index")).toBe("0");
      expect(sheetParts("sheet-backdrop")[0].classList.contains("sheet__backdrop--blur")).toBe(true);
      expect(getComputedStyle(sheetParts("sheet-backdrop")[0]).backdropFilter).toContain("blur(8px)");

      firstOpen.value = true;
      await nextTick();
      const open = sheetParts("sheet-backdrop");
      const bottom = open.find((el) => el.classList.contains("sheet__backdrop--blur"))!;
      const upper = open.find((el) => el.classList.contains("sheet__backdrop--opaque"))!;
      expect(bottom.getAttribute("data-stack-index")).toBe("0");
      expect(upper.getAttribute("data-stack-index")).toBe("1");
      expect(paintsBackdrop(upper)).toBe(false);
      expect(getComputedStyle(bottom).backdropFilter).toContain("blur(8px)");

      secondOpen.value = false;
      await nextTick();
      expect(sheetParts("sheet-overlay")).toHaveLength(2);
      expect(bottom.getAttribute("data-stack-index")).toBe("0");
      expect(upper.getAttribute("data-stack-index")).toBe("1");

      await new Promise((resolve) => setTimeout(resolve, 320));
      const remaining = sheetParts("sheet-backdrop");
      expect(remaining).toHaveLength(1);
      expect(remaining[0]).toBe(upper);
      expect(remaining[0].getAttribute("data-stack-index")).toBe("0");
      expect(getComputedStyle(remaining[0]).backgroundColor).toBe("#00000080");
    } finally {
      wrapper.unmount();
    }
  });

  it("keeps a retained closed sheet out of the stack so the next sheet is index 0", async () => {
    const firstOpen = ref(true);
    const secondOpen = ref(false);
    const retain = ref(true);
    const Host = defineComponent({
      setup() {
        return () =>
          h("div", [
            h(
              Sheet,
              {
                isOpen: firstOpen.value,
                "onUpdate:isOpen": (value: boolean) => (firstOpen.value = value),
              },
              () =>
                h(Sheet.Backdrop, { variant: "blur", isExiting: retain.value }, () =>
                  h(Sheet.Content, () => h(Sheet.Dialog, () => h(Sheet.Heading, () => "Retained"))),
                ),
            ),
            h(
              Sheet,
              {
                isOpen: secondOpen.value,
                "onUpdate:isOpen": (value: boolean) => (secondOpen.value = value),
              },
              () => sheetTree("opaque"),
            ),
          ]);
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    try {
      await nextTick();
      const retainedBackdrop = sheetParts("sheet-backdrop")[0];
      expect(retainedBackdrop.getAttribute("data-stack-index")).toBe("0");

      firstOpen.value = false;
      await nextTick();
      expect(sheetParts("sheet-overlay")).toHaveLength(1);
      expect(sheetParts("sheet-overlay")[0].hasAttribute("hidden")).toBe(false);
      expect(retainedBackdrop.getAttribute("data-stack-index")).toBe("0");
      expect(getComputedStyle(retainedBackdrop).backdropFilter).toContain("blur(8px)");

      await new Promise((resolve) => setTimeout(resolve, 320));
      const retainedOverlay = sheetParts("sheet-overlay")[0];
      expect(retainedBackdrop.isConnected).toBe(true);
      expect(retainedOverlay.hasAttribute("hidden")).toBe(true);
      expect(retainedOverlay.style.display).toBe("none");
      expect(retainedBackdrop.hasAttribute("data-stack-index")).toBe(false);
      expect(document.body.style.overflow).toBe("");

      secondOpen.value = true;
      await nextTick();
      const openOverlay = sheetParts("sheet-overlay").find((el) => !el.hasAttribute("data-closed"))!;
      const openBackdrop = openOverlay.querySelector("[data-slot='sheet-backdrop']") as HTMLElement;
      expect(openBackdrop).not.toBe(retainedBackdrop);
      expect(openOverlay.getAttribute("data-stack-index")).toBe("0");
      expect(openBackdrop.getAttribute("data-stack-index")).toBe("0");
      expect(openBackdrop.classList.contains("sheet__backdrop--opaque")).toBe(true);
      expect(getComputedStyle(openBackdrop).backgroundColor).toBe("#00000080");
      expect(retainedBackdrop.hasAttribute("data-stack-index")).toBe(false);

      retain.value = false;
      await nextTick();
      expect(retainedBackdrop.isConnected).toBe(false);
      expect(sheetParts("sheet-backdrop")).toEqual([openBackdrop]);
      expect(openBackdrop.getAttribute("data-stack-index")).toBe("0");
    } finally {
      wrapper.unmount();
    }
  });
});

function dispatchPointer(
  el: Element,
  type: "pointerdown" | "pointermove" | "pointerup" | "pointercancel",
  x: number,
  y: number,
  timeStamp: number,
  pointerType: "mouse" | "touch" | "pen" = "mouse",
) {
  const event = new PointerEvent(type, {
    bubbles: true,
    cancelable: true,
    button: 0,
    pointerId: 1,
    pointerType,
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

function bodyEl() {
  return query("sheet-body") as HTMLElement;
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
    expect(contentEl().getAttribute("data-expanded")).toBe("true");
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

  async function dragBody(
    from: { x: number; y: number },
    to: { x: number; y: number },
    elapsed = 1000,
  ) {
    const body = bodyEl();
    dispatchPointer(body, "pointerdown", from.x, from.y, 0, "touch");
    dispatchPointer(body, "pointermove", to.x, to.y, elapsed, "touch");
    await nextTick();
    return body;
  }

  async function releaseBody(to: { x: number; y: number }, elapsed = 1100) {
    dispatchPointer(bodyEl(), "pointerup", to.x, to.y, elapsed, "touch");
    await nextTick();
  }

  it("settles an upward body swipe on the next snap instead of leaving the first height", async () => {
    const { wrapper, isOpen } = mountSheet();
    await nextTick();
    expect(contentEl().style.height).toBe("148px");

    const from = { x: 200, y: 500 };
    const to = { x: 200, y: 340 };
    await dragBody(from, to);
    expect(contentEl().style.height).toBe("308px");
    expect(handleEl().hasAttribute("data-dragging")).toBe(false);
    expect(usedBox(dialogEl())).toBe(308);

    await releaseBody(to);
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("355px");
    expect(usedBox(dialogEl())).toBe(355);
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);
    expect(backdropEl().style.opacity).toBe("0");
    wrapper.unmount();
  });

  it("expands to the full detent when the body is swiped past the last snap", async () => {
    const { wrapper, isOpen } = mountSheet();
    await nextTick();
    await dragBody({ x: 200, y: 500 }, { x: 200, y: 340 });
    await releaseBody({ x: 200, y: 340 });
    expect(contentEl().style.height).toBe("355px");

    const from = { x: 200, y: 500 };
    const mid = { x: 200, y: 277 };
    await dragBody(from, mid);
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);

    await releaseBody(mid);
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("800px");
    expect(usedBox(dialogEl())).toBe(800);
    expect(contentEl().getAttribute("data-expanded")).toBe("true");
    expect(Number(backdropEl().style.opacity)).toBe(1);
    wrapper.unmount();
  });

  it("advances one detent when the body is flicked, and can pass an intermediate snap", async () => {
    const flicked = mountSheet();
    await nextTick();
    await dragBody({ x: 80, y: 400 }, { x: 80, y: 370 }, 20);
    await releaseBody({ x: 80, y: 370 }, 21);
    expect(flicked.isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("355px");
    flicked.wrapper.unmount();

    const { wrapper } = mountSheet({ snapPoints: ["148px", "355px", "520px"] });
    await nextTick();
    await dragBody({ x: 40, y: 700 }, { x: 40, y: 280 }, 2000);
    await releaseBody({ x: 40, y: 280 }, 2200);
    expect(contentEl().style.height).toBe("520px");
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);
    wrapper.unmount();
  });

  it("keeps a click on a body button, and does not press it once the gesture becomes a swipe", async () => {
    const presses: string[] = [];
    const isOpen = ref(true);
    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Sheet,
            {
              isOpen: isOpen.value,
              snapPoints: ["148px", "355px"],
              "onUpdate:isOpen": (value: boolean) => {
                isOpen.value = value;
              },
            },
            () =>
              h(Sheet.Backdrop, () =>
                h(Sheet.Content, () =>
                  h(Sheet.Dialog, () => [
                    h(Sheet.Handle),
                    h(Sheet.Body, () =>
                      h(Button, { onPress: () => presses.push("press") }, () => "Save"),
                    ),
                  ]),
                ),
              ),
          );
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    await nextTick();
    const button = document.querySelector("button") as HTMLElement;
    dispatchPointer(button, "pointerdown", 200, 500, 0);
    dispatchPointer(button, "pointerup", 200, 500, 30);
    await nextTick();
    expect(presses).toEqual(["press"]);
    expect(contentEl().style.height).toBe("148px");

    dispatchPointer(button, "pointerdown", 200, 500, 0, "touch");
    dispatchPointer(button, "pointermove", 200, 340, 1000, "touch");
    dispatchPointer(button, "pointerup", 200, 340, 1100, "touch");
    await nextTick();
    expect(presses).toEqual(["press"]);
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("355px");
    wrapper.unmount();
  });

  it("does not move a snap sheet when the body is dragged with a mouse", async () => {
    const { wrapper, isOpen } = mountSheet();
    await nextTick();
    const body = bodyEl();
    dispatchPointer(body, "pointerdown", 200, 500, 0, "mouse");
    dispatchPointer(body, "pointermove", 200, 320, 200, "mouse");
    dispatchPointer(body, "pointerup", 200, 320, 220, "mouse");
    await nextTick();
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("148px");
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);
    expect(handleEl().hasAttribute("data-dragging")).toBe(false);
    wrapper.unmount();
  });

  it("settles a wheel on the next detent, and a long wheel on the full sheet", async () => {
    const { wrapper, isOpen } = mountSheet();
    await nextTick();
    bodyEl().dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: 200 }));
    await nextTick();
    expect(contentEl().style.height).toBe("348px");
    await new Promise((resolve) => setTimeout(resolve, 160));
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("355px");
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);

    bodyEl().dispatchEvent(new WheelEvent("wheel", { bubbles: true, cancelable: true, deltaY: 500 }));
    await new Promise((resolve) => setTimeout(resolve, 160));
    expect(contentEl().style.height).toBe("800px");
    expect(contentEl().getAttribute("data-expanded")).toBe("true");
    wrapper.unmount();
  });

  it("does not dismiss a sheet without snap points from a body swipe past 48px", async () => {
    const plain = mountSheet({ snapPoints: undefined });
    await nextTick();
    expect(contentEl().getAttribute("data-expanded")).toBe("true");
    await dragBody({ x: 20, y: 100 }, { x: 20, y: 180 });
    await releaseBody({ x: 20, y: 180 });
    expect(plain.isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("");

    await drag({ x: 20, y: 100 }, { x: 20, y: 160 });
    await release({ x: 20, y: 160 });
    expect(plain.isOpen.value).toBe(false);
    plain.wrapper.unmount();
  });

  it("collapses toward the edge from the body only when the expanded body cannot scroll that way", async () => {
    const { wrapper, isOpen } = mountSheet();
    await nextTick();
    await dragBody({ x: 200, y: 700 }, { x: 200, y: 200 }, 2000);
    await releaseBody({ x: 200, y: 200 }, 2200);
    expect(contentEl().style.height).toBe("800px");
    expect(contentEl().getAttribute("data-expanded")).toBe("true");

    const body = bodyEl();
    Object.defineProperty(body, "scrollHeight", { configurable: true, get: () => 2000 });
    Object.defineProperty(body, "clientHeight", { configurable: true, get: () => 400 });
    body.scrollTop = 200;
    await dragBody({ x: 200, y: 100 }, { x: 200, y: 400 });
    await releaseBody({ x: 200, y: 400 });
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("800px");
    expect(contentEl().getAttribute("data-expanded")).toBe("true");

    body.scrollTop = 0;
    await dragBody({ x: 200, y: 100 }, { x: 200, y: 400 });
    await releaseBody({ x: 200, y: 400 });
    expect(isOpen.value).toBe(true);
    expect(contentEl().style.height).toBe("355px");
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);
    wrapper.unmount();
  });
});

const SCROLLABLE_PARAGRAPH =
  "Paragraph 1: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam. Donec nec vestibulum libero.";

/** Official rule: the body scrolls only after the sheet is fully revealed. */
function installSheetScrollCss() {
  const style = document.createElement("style");
  style.setAttribute("data-sheet-scroll-test", "");
  style.textContent = `
    .sheet__body { min-height: 0; flex: auto; overflow-x: hidden; overflow-y: hidden; }
    .sheet__content[data-expanded] .sheet__body { overflow-y: auto; }
    .sheet__dialog { display: flex; flex-direction: column; min-height: 0; overflow: hidden; }
    .sheet__content { overflow: clip; box-sizing: content-box; }
  `;
  document.head.appendChild(style);
  return () => style.remove();
}

describe("Sheet scrollable body", () => {
  let removeCss: (() => void) | undefined;

  beforeEach(() => {
    removeCss = installSheetScrollCss();
  });

  afterEach(() => {
    removeCss?.();
    document.body.innerHTML = "";
  });

  function mountScrollable(options?: { snapPoints?: Array<number | string> }) {
    const Host = defineComponent({
      setup() {
        return () =>
          h(
            Sheet,
            {
              isOpen: true,
              snapPoints: options?.snapPoints,
            },
            () => [
              h(Sheet.Backdrop, () =>
                h(Sheet.Content, { class: "mx-auto max-h-[95vh] max-w-[420px]" }, () =>
                  h(Sheet.Dialog, () => [
                    h(Sheet.Handle),
                    h(Sheet.CloseTrigger),
                    h(Sheet.Header, () => h(Sheet.Heading, () => "Terms & Conditions")),
                    h(Sheet.Body, () =>
                      Array.from({ length: 20 }, (_, index) =>
                        h(
                          "p",
                          { key: index, class: "mb-3 text-sm text-muted" },
                          index === 0
                            ? SCROLLABLE_PARAGRAPH
                            : SCROLLABLE_PARAGRAPH.replace("Paragraph 1", `Paragraph ${index + 1}`),
                        ),
                      ),
                    ),
                    h(Sheet.Footer, () => [
                      h(Sheet.Close, () => h(Button, { variant: "secondary" }, () => "Decline")),
                      h(Sheet.Close, () => h(Button, { variant: "secondary" }, () => "Accept")),
                    ]),
                  ]),
                ),
              ),
            ],
          );
      },
    });
    return mount(Host, { attachTo: document.body });
  }

  it("reveals a sheet without snap points so the body can scroll", async () => {
    const wrapper = mountScrollable();
    await nextTick();
    const content = contentEl();
    const body = query("sheet-body") as HTMLElement;
    const dialog = dialogEl();
    const overlay = query("sheet-overlay") as HTMLElement;

    expect(content.hasAttribute("data-snap-points")).toBe(false);
    expect(content.getAttribute("data-expanded")).toBe("true");
    expect(content.className).toContain("max-h-[95vh]");
    expect(content.className).toContain("max-w-[420px]");
    expect(content.style.height).toBe("");
    expect(content.style.display).toBe("flex");
    expect(content.style.flexDirection).toBe("column");
    expect(content.style.minHeight).toBe("0");
    expect(dialog.style.height).toBe("100%");
    expect(dialog.style.width).toBe("100%");
    expect(dialog.style.maxHeight).toBe("100%");
    expect(dialog.style.flex).toBe("1 1 auto");
    expect(dialog.style.minHeight).toBe("0");
    expect(overlay.style.position).toBe("fixed");
    expect(overlay.style.top).toBe("0px");
    expect(overlay.style.right).toBe("0px");
    expect(overlay.style.bottom).toBe("0px");
    expect(overlay.style.left).toBe("0px");
    expect(overlay.style.display).toBe("flex");
    expect(overlay.style.alignItems).toBe("center");
    expect(overlay.style.justifyContent).toBe("flex-end");
    expect(document.querySelectorAll("[data-slot='sheet-body'] p")).toHaveLength(20);

    // Official CSS keeps the body overflow:hidden until data-expanded.
    // happy-dom does not lay out scrollports, so the expanded selector and
    // computed overflow are what fail when the body cannot scroll.
    const scrollport = document.querySelector(
      ".sheet__content[data-expanded] .sheet__body",
    ) as HTMLElement | null;
    expect(scrollport).toBe(body);
    expect(getComputedStyle(body).overflowY).toBe("auto");
    wrapper.unmount();
  });

  it("keeps the body from scrolling at a partial snap", async () => {
    const wrapper = mountScrollable({ snapPoints: ["148px", "355px"] });
    await nextTick();
    const content = contentEl();
    const body = query("sheet-body") as HTMLElement;
    expect(content.style.height).toBe("148px");
    expect(content.hasAttribute("data-expanded")).toBe(false);
    expect(document.querySelector(".sheet__content[data-expanded] .sheet__body")).toBeNull();
    expect(getComputedStyle(body).overflowY).toBe("hidden");
    expect(dialogEl().style.height).toBe("100%");
    expect(dialogEl().style.flex).toBe("1 1 auto");
    wrapper.unmount();
  });

  it("keeps partial-detent overflow hidden after a body swipe, then scrolls at the full detent", async () => {
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 1200 });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 800 });
    const proto = HTMLElement.prototype;
    if (typeof proto.setPointerCapture !== "function") {
      proto.setPointerCapture = () => {};
      proto.releasePointerCapture = () => {};
      proto.hasPointerCapture = () => false;
    }
    const wrapper = mountScrollable({ snapPoints: ["148px", "355px"] });
    await nextTick();
    const body = query("sheet-body") as HTMLElement;
    expect(getComputedStyle(body).overflowY).toBe("hidden");

    dispatchPointer(body, "pointerdown", 200, 500, 0, "touch");
    dispatchPointer(body, "pointermove", 200, 340, 1000, "touch");
    dispatchPointer(body, "pointerup", 200, 340, 1100, "touch");
    await nextTick();
    expect(contentEl().style.height).toBe("355px");
    expect(contentEl().hasAttribute("data-expanded")).toBe(false);
    expect(getComputedStyle(body).overflowY).toBe("hidden");
    expect(dialogEl().style.height).toBe("100%");

    dispatchPointer(body, "pointerdown", 200, 500, 0, "touch");
    dispatchPointer(body, "pointermove", 200, 277, 1000, "touch");
    dispatchPointer(body, "pointerup", 200, 277, 1100, "touch");
    await nextTick();
    expect(contentEl().style.height).toBe("800px");
    expect(contentEl().getAttribute("data-expanded")).toBe("true");
    expect(getComputedStyle(body).overflowY).toBe("auto");
    expect(dialogEl().style.touchAction).toBe("");
    wrapper.unmount();
  });
});
