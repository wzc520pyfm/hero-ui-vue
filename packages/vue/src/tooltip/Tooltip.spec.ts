import { mount, flushPromises } from "@vue/test-utils";
import { defineComponent, h, nextTick } from "vue";
import { describe, expect, it, afterEach } from "vitest";
import { Button } from "../button";
import { Tooltip } from "./index";

function query(slot: string) {
  return document.querySelector(`[data-slot='${slot}']`);
}

function padded(child: ReturnType<typeof h>) {
  return h("div", { style: "padding: 240px" }, [child]);
}

describe("Tooltip", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("shows on hover with delay 0 and applies official classes", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          padded(
            h(Tooltip, { delay: 0, closeDelay: 0 }, () => [
              h(Button, { variant: "secondary" }, () => "Hover me"),
              h(Tooltip.Content, { showArrow: true, placement: "top" }, () => [
                h(Tooltip.Arrow),
                h("p", () => "This is a tooltip"),
              ]),
            ]),
          );
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    wrapper.get("button").element.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    await nextTick();
    await flushPromises();
    const content = query("tooltip")!;
    expect(content.classList.contains("tooltip")).toBe(true);
    expect(content.getAttribute("role")).toBe("tooltip");
    expect(["top", "bottom"]).toContain(content.getAttribute("data-placement"));
    expect(content.textContent).toContain("This is a tooltip");
    expect(query("tooltip-arrow")).not.toBeNull();
    expect(query("overlay-arrow")).not.toBeNull();
    wrapper.get("button").element.dispatchEvent(new MouseEvent("mouseleave", { bubbles: true }));
    await nextTick();
    await new Promise((r) => setTimeout(r, 320));
    expect(query("tooltip")).toBeNull();
    wrapper.unmount();
  });

  it("does not add aria-expanded to a Button trigger when closed or open", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          padded(
            h(Tooltip, { delay: 0, closeDelay: 0 }, () => [
              h(Button, null, () => "Hover me"),
              h(Tooltip.Content, () => h("p", () => "Tooltip")),
            ]),
          );
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    const button = wrapper.get("button");
    expect(button.attributes("aria-expanded")).toBeUndefined();
    button.element.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    await nextTick();
    await flushPromises();
    expect(query("tooltip")).not.toBeNull();
    expect(button.attributes("aria-expanded")).toBeUndefined();
    wrapper.unmount();
  });

  it("supports Tooltip.Trigger and placement left", async () => {
    const Host = defineComponent({
      setup() {
        return () =>
          padded(
            h(Tooltip, { delay: 0 }, () => [
              h(Tooltip.Trigger, { "aria-label": "Info" }, () => h("span", () => "i")),
              h(Tooltip.Content, { placement: "left" }, () => h("p", () => "More")),
            ]),
          );
      },
    });
    const wrapper = mount(Host, { attachTo: document.body });
    const trigger = query("tooltip-trigger")!;
    expect(trigger.classList.contains("tooltip__trigger")).toBe(true);
    trigger.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
    await nextTick();
    await flushPromises();
    expect(["left", "right"]).toContain(query("tooltip")!.getAttribute("data-placement"));
    expect(query("tooltip")!.textContent).toContain("More");
    wrapper.unmount();
  });
});
