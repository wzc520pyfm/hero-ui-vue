import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { describe, expect, it } from "vitest";
import Reorder from "./table/Reorder.vue";

function rowNames(wrapper: ReturnType<typeof mount>) {
  return wrapper.findAll("[data-slot='table-row']").map((row) => row.attributes("data-key"));
}

describe("table reorder demo", () => {
  it("moves a row with the keyboard the way the React Aria reorder example does", async () => {
    const wrapper = mount(Reorder);
    expect(rowNames(wrapper)).toEqual(["1", "2", "3", "4"]);
    const handle = wrapper.get("[aria-label='Reorder Games']").element;
    expect(handle.getAttribute("slot")).toBe("drag");

    handle.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    await nextTick();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    await nextTick();

    expect(rowNames(wrapper)).toEqual(["2", "1", "3", "4"]);
    expect(wrapper.text()).toContain("Program Files");
    expect(wrapper.find("[data-dragging]").exists()).toBe(false);
  });
});