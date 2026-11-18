import { mount, flushPromises } from "@vue/test-utils";
import { nextTick } from "vue";
import { describe, expect, it } from "vitest";
import SelectVirtualization from "./select/Virtualization.vue";
import AutocompleteVirtualization from "./autocomplete/Virtualization.vue";
import UserSelection from "./autocomplete/UserSelection.vue";
import UserSelectionMultiple from "./autocomplete/UserSelectionMultiple.vue";
import LocationSearch from "./autocomplete/LocationSearch.vue";
import TagGroupSelection from "./autocomplete/TagGroupSelection.vue";
import EmailRecipients from "./autocomplete/EmailRecipients.vue";

function pointerClick(el: Element) {
  el.dispatchEvent(
    new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
  );
  el.dispatchEvent(
    new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
  );
}

function option(label: string) {
  return [...document.querySelectorAll("[data-slot='list-box-item']")].find((node) =>
    node.textContent?.includes(label),
  );
}

describe("wave 19 docs demos", () => {
  it("virtualizes a Select collection and an Autocomplete list", async () => {
    const select = mount(SelectVirtualization, { attachTo: document.body });
    pointerClick(select.get("[data-slot='select-trigger']").element);
    await nextTick();
    await flushPromises();
    const selectItems = [...document.querySelectorAll("[data-slot='list-box-item']")];
    expect(selectItems.length).toBeGreaterThan(0);
    expect(selectItems.length).toBeLessThan(80);
    expect(selectItems.some((node) => node.textContent?.includes("Emma Smith"))).toBe(true);
    expect(selectItems.some((node) => node.textContent?.includes("Benjamin Martinez"))).toBe(false);
    select.unmount();

    const autocomplete = mount(AutocompleteVirtualization, { attachTo: document.body });
    pointerClick(autocomplete.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    const rows = [...document.querySelectorAll("[data-slot='list-box-item']")];
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.length).toBeLessThan(80);
    expect(rows.some((node) => node.textContent?.includes("Emma Smith"))).toBe(true);
    const input = document.querySelector("[data-slot='autocomplete-filter'] input") as HTMLInputElement;
    input.value = "zzz-no-such-user";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await nextTick();
    expect(document.querySelector("[data-slot='empty-state']")?.textContent).toContain("No results found");
    autocomplete.unmount();
  });

  it("shows the selected user avatar and removable teammate tags", async () => {
    const single = mount(UserSelection, { attachTo: document.body });
    pointerClick(single.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    expect(option("Bob")?.querySelector("[data-slot='avatar']")).not.toBeNull();
    pointerClick(option("Bob")!);
    await nextTick();
    expect(single.get("[data-slot='autocomplete-value']").text()).toContain("Bob");
    expect(single.get("[data-slot='avatar']").exists()).toBe(true);
    single.unmount();

    const multiple = mount(UserSelectionMultiple, { attachTo: document.body });
    pointerClick(multiple.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    pointerClick(option("Bob")!);
    await nextTick();
    pointerClick(option("Fred")!);
    await nextTick();
    expect(multiple.get("[data-slot='tag-group']").text()).toContain("Bob");
    expect(multiple.get("[data-slot='tag-group']").text()).toContain("Fred");
    const remove = [...multiple.element.querySelectorAll("[data-slot='tag-remove-button']")].find((node) =>
      node.closest("[data-slot='tag']")?.textContent?.includes("Bob"),
    );
    pointerClick(remove!);
    await nextTick();
    expect(multiple.get("[data-slot='tag-group']").text()).not.toContain("Bob");
    expect(multiple.get("[data-slot='tag-group']").text()).toContain("Fred");
    expect(document.querySelector("[data-slot='autocomplete-popover']")).not.toBeNull();
    multiple.unmount();
  });

  it("filters cities, tags, and email recipients", async () => {
    const cities = mount(LocationSearch, { attachTo: document.body });
    pointerClick(cities.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    const cityInput = document.querySelector("[data-slot='autocomplete-filter'] input") as HTMLInputElement;
    cityInput.value = "par";
    cityInput.dispatchEvent(new Event("input", { bubbles: true }));
    await nextTick();
    const visibleCities = [...document.querySelectorAll("[data-slot='list-box-item']")].filter(
      (node) => (node as HTMLElement).style.display !== "none" && !node.hasAttribute("hidden"),
    );
    expect(visibleCities).toHaveLength(1);
    expect(visibleCities[0]?.textContent).toContain("Paris");
    cityInput.value = "zzz";
    cityInput.dispatchEvent(new Event("input", { bubbles: true }));
    await nextTick();
    expect(document.querySelector("[data-slot='empty-state']")?.textContent).toMatch(/Searching|No cities found/);
    cities.unmount();

    const tags = mount(TagGroupSelection, { attachTo: document.body });
    pointerClick(tags.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    pointerClick(option("Vue")!);
    await nextTick();
    expect(tags.get("[data-slot='tag']").text()).toContain("Vue");
    tags.unmount();

    const mail = mount(EmailRecipients, { attachTo: document.body });
    pointerClick(mail.get("[data-slot='autocomplete-trigger']").element);
    await nextTick();
    await flushPromises();
    pointerClick(option("alice@example.com")!);
    await nextTick();
    expect(mail.get("[data-slot='tag']").text()).toContain("alice@example.com");
    mail.unmount();
  });
});
