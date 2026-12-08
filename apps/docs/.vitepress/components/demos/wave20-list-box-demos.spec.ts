import { mount, flushPromises } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it, vi } from "vitest";
import Basic from "./list-box/Basic.vue";
import Controlled from "./list-box/Controlled.vue";
import CustomCheckIcon from "./list-box/CustomCheckIcon.vue";
import CustomStyles from "./list-box/CustomStyles.vue";
import Disabled from "./list-box/Disabled.vue";
import Multiple from "./list-box/Multiple.vue";
import Sections from "./list-box/Sections.vue";
import RenderFunction from "./list-box/RenderFunction.vue";
import RenderFunctionZh from "./list-box/RenderFunctionZh.vue";
import Virtualization from "./list-box/Virtualization.vue";
import VirtualizationZh from "./list-box/VirtualizationZh.vue";

function pointerClick(el: Element) {
  el.dispatchEvent(
    new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
  );
  el.dispatchEvent(
    new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
  );
}

function items() {
  return [...document.querySelectorAll("[data-slot='list-box-item']")];
}

function itemByText(label: string) {
  return items().find((node) => node.textContent?.includes(label));
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("wave 20 ListBox docs demos", () => {
  it("virtualizes the official 1000-row ListBox in English and Chinese", async () => {
    const english = mount(Virtualization, { attachTo: document.body });
    await nextTick();
    await flushPromises();
    const list = english.get("[data-slot='list-box']").element as HTMLElement;
    expect(list.getAttribute("aria-label")).toBe("Virtualized list with 1000 items");
    expect(list.className).toContain("h-[400px]");
    expect(list.className).toContain("overflow-y-auto");
    let rows = items();
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.length).toBeLessThan(80);
    expect(rows.some((node) => node.textContent?.includes("Emma Smith"))).toBe(true);
    expect(rows.some((node) => node.textContent?.includes("emma.smith@acme.com"))).toBe(true);
    expect(rows.some((node) => node.textContent?.includes("Benjamin Martinez"))).toBe(false);
    const row = rows[0] as HTMLElement;
    const slot = row.parentElement as HTMLElement;
    expect(row.style.height).toBe("");
    expect(row.style.position).toBe("");
    expect(slot.getAttribute("role")).toBe("presentation");
    expect(slot.style.height).toBe("50px");
    expect(slot.style.position).toBe("absolute");
    expect(slot.style.top).toBe("0px");
    expect(slot.style.overflow).toBe("visible");
    expect(slot.style.contain).toBe("size layout style");
    const content = list.firstElementChild as HTMLElement;
    expect(content.getAttribute("role")).toBe("presentation");
    expect(content.style.height).toBe("50000px");
    expect(list.style.padding).toBe("0px");
    expect(list.style.overflowY).toBe("auto");

    list.scrollTop = 50 * 900;
    list.dispatchEvent(new Event("scroll"));
    await nextTick();
    rows = items();
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.length).toBeLessThan(80);
    expect(rows.some((node) => node.textContent?.includes("Emma Smith"))).toBe(false);
    expect(rows.some((node) => node.textContent?.includes("Emma Garcia"))).toBe(true);

    // Tabbing in with no focused key uses the collection's first enabled row
    // and scrolls it into view, the same as React Aria getFirstKey().
    list.focus();
    await nextTick();
    await nextTick();
    expect(items().some((node) => node.textContent?.includes("Emma Smith"))).toBe(true);
    expect(
      items().find((node) => node.getAttribute("data-focused") === "true")?.textContent,
    ).toContain("Emma Smith");
    for (let i = 0; i < 8; i += 1) {
      list.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
      await nextTick();
    }
    expect(
      items().find((node) => node.getAttribute("data-focused") === "true")?.textContent,
    ).toContain("Isabella Smith");
    english.unmount();

    const chinese = mount(VirtualizationZh, { attachTo: document.body });
    await nextTick();
    const chineseList = chinese.get("[data-slot='list-box']").element as HTMLElement;
    expect(chineseList.getAttribute("aria-label")).toBe("包含 1000 项的虚拟化列表");
    const chineseRows = items();
    expect(chineseRows.length).toBeGreaterThan(0);
    expect(chineseRows.length).toBeLessThan(80);
    expect(chineseRows.some((node) => node.textContent?.includes("Emma Smith"))).toBe(true);
    expect(chineseRows.some((node) => node.textContent?.includes("Benjamin Martinez"))).toBe(false);
    chinese.unmount();
  });

  it("follows the official user, section, controlled, and custom-indicator examples", async () => {
    const basic = mount(Basic, { attachTo: document.body });
    expect(basic.get("[data-slot='list-box']").attributes("aria-label")).toBe("Users");
    expect(basic.findAll("[data-slot='avatar']")).toHaveLength(3);
    expect(basic.text()).toContain("martha@heroui.com");
    pointerClick(itemByText("Fred")!);
    await nextTick();
    expect(itemByText("Fred")?.getAttribute("data-selected")).toBe("true");
    basic.unmount();

    const multiple = mount(Multiple, { attachTo: document.body });
    expect(multiple.get("[data-slot='surface']").exists()).toBe(true);
    pointerClick(itemByText("Bob")!);
    await nextTick();
    pointerClick(itemByText("Martha")!);
    await nextTick();
    expect(itemByText("Bob")?.getAttribute("aria-selected")).toBe("true");
    expect(itemByText("Martha")?.getAttribute("aria-selected")).toBe("true");
    expect(itemByText("Fred")?.getAttribute("aria-selected")).toBe("false");
    multiple.unmount();

    const alert = vi.spyOn(window, "alert").mockImplementation(() => {});
    const disabled = mount(Disabled, { attachTo: document.body });
    expect(disabled.text()).toContain("Actions");
    expect(disabled.text()).toContain("Danger zone");
    expect(disabled.findAll("svg").length).toBeGreaterThanOrEqual(3);
    expect(itemByText("Delete file")?.getAttribute("data-disabled")).toBe("true");
    pointerClick(itemByText("Delete file")!);
    await nextTick();
    expect(alert).not.toHaveBeenCalled();
    pointerClick(itemByText("New file")!);
    await nextTick();
    expect(alert).toHaveBeenCalledWith("Selected item: new-file");
    disabled.unmount();

    alert.mockClear();
    const sections = mount(Sections, { attachTo: document.body });
    expect(sections.find("[data-slot='separator']").exists()).toBe(true);
    pointerClick(itemByText("Edit file")!);
    await nextTick();
    expect(alert).toHaveBeenCalledWith("Selected item: edit-file");
    sections.unmount();
    alert.mockRestore();

    const controlled = mount(Controlled, { attachTo: document.body });
    expect(controlled.text()).toContain("Selected: 1");
    expect(itemByText("Bob")?.querySelector("[data-slot='list-box-item-indicator'] svg")).not.toBeNull();
    expect(itemByText("Fred")?.querySelector("[data-slot='list-box-item-indicator'] svg")).toBeNull();
    pointerClick(itemByText("Fred")!);
    await nextTick();
    expect(controlled.text()).toContain("Selected: 1, 2");
    expect(itemByText("Fred")?.querySelector("[data-slot='list-box-item-indicator'] svg")).not.toBeNull();
    controlled.unmount();

    const custom = mount(CustomCheckIcon, { attachTo: document.body });
    expect(custom.find("[data-slot='list-box-item-indicator'] svg").exists()).toBe(false);
    pointerClick(itemByText("Martha")!);
    await nextTick();
    expect(itemByText("Martha")?.querySelector("[data-slot='list-box-item-indicator'] svg")).not.toBeNull();
    custom.unmount();

    const styles = mount(CustomStyles, { attachTo: document.body });
    expect(styles.get("[data-slot='list-box']").attributes("aria-label")).toBe("Assignee");
    const styled = itemByText("Bob") as HTMLElement;
    expect(styled.className).toContain("data-[focused=true]:bg-accent/10");
    expect(styled.className).toContain("data-[selected=true]:bg-accent/5");
    styles.unmount();
  });

  it("renders the official ListBox render function as a div and item spans", async () => {
    const english = mount(RenderFunction, { attachTo: document.body });
    const list = english.get("[data-slot='list-box']");
    expect(list.element.tagName).toBe("DIV");
    expect(list.attributes("aria-label")).toBe("Users");
    expect(list.attributes("data-custom")).toBe("true");
    expect(list.classes()).toContain("w-[220px]");
    const rows = english.findAll("[data-slot='list-box-item']");
    expect(rows.map((row) => row.element.tagName)).toEqual(["SPAN", "SPAN", "SPAN"]);
    expect(rows.map((row) => row.attributes("data-custom"))).toEqual(["foo", "bar", "baz"]);
    expect(english.text()).toContain("bob@heroui.com");
    expect(english.text()).toContain("martha@heroui.com");
    pointerClick(itemByText("Fred")!);
    await nextTick();
    expect(itemByText("Fred")?.getAttribute("data-selected")).toBe("true");
    expect(itemByText("Bob")?.getAttribute("data-selected")).toBeNull();
    english.unmount();

    const chinese = mount(RenderFunctionZh, { attachTo: document.body });
    const chineseList = chinese.get("[data-slot='list-box']");
    expect(chineseList.attributes("aria-label")).toBe("用户");
    expect(chineseList.element.tagName).toBe("DIV");
    expect(chineseList.attributes("data-custom")).toBe("true");
    const chineseRows = chinese.findAll("[data-slot='list-box-item']");
    expect(chineseRows.map((row) => row.attributes("data-custom"))).toEqual(["foo", "bar", "baz"]);
    expect(chineseRows.every((row) => row.element.tagName === "SPAN")).toBe(true);
    chinese.unmount();
  });
});
