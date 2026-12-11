import { flushPromises, mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, describe, expect, it } from "vitest";
import AutocompleteBasic from "./autocomplete/Basic.vue";
import AutocompleteBasicZh from "./autocomplete/BasicZh.vue";
import AutocompleteControlledOpen from "./autocomplete/ControlledOpen.vue";
import AutocompleteMultiple from "./autocomplete/Multiple.vue";
import AutocompleteMultipleZh from "./autocomplete/MultipleZh.vue";
import AutocompleteVariants from "./autocomplete/Variants.vue";
import AutocompleteVariantsZh from "./autocomplete/VariantsZh.vue";

function pointerClick(el: Element) {
  el.dispatchEvent(
    new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
  );
  el.dispatchEvent(
    new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1, pointerType: "mouse" }),
  );
}

async function settle() {
  await nextTick();
  await flushPromises();
}

async function selectFirstOption(wrapper: ReturnType<typeof mount>, triggerIndex: number) {
  const trigger = wrapper.findAll("[data-slot='autocomplete-trigger']")[triggerIndex];
  expect(trigger, `trigger #${triggerIndex}`).toBeTruthy();

  pointerClick(trigger.element);
  await settle();

  const listId = trigger.attributes("aria-controls");
  expect(listId, `listbox id for trigger #${triggerIndex}`).toBeTruthy();
  const listbox = document.getElementById(listId!);
  expect(listbox, `listbox for trigger #${triggerIndex}`).not.toBeNull();

  const option = listbox!.querySelector("[role='option']");
  expect(option, `option in listbox for trigger #${triggerIndex}`).not.toBeNull();
  const optionText = option!.textContent?.trim() ?? "";

  pointerClick(option!);
  option!.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  await settle();

  // Close the popover so the next trigger is tested against a clean overlay.
  document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  await settle();

  const value = wrapper.findAll("[data-slot='autocomplete-value']")[triggerIndex];
  expect(value, `value for trigger #${triggerIndex}`).toBeTruthy();
  return { optionText, value: value! };
}

function expectMultiSelectValue(wrapper: ReturnType<typeof mount>, triggerIndex: number, optionText: string) {
  const value = wrapper.findAll("[data-slot='autocomplete-value']")[triggerIndex];
  expect(value, `value for trigger #${triggerIndex}`).toBeTruthy();
  expect(value!.text()).toContain(optionText);

  const tag = value!.find("[data-slot='tag']");
  expect(tag.exists(), `tag in value for trigger #${triggerIndex}`).toBe(true);
  expect(tag.text()).toContain(optionText);
}

async function exerciseMultiSelectDemo(component: Parameters<typeof mount>[0], triggerIndexes: number[]) {
  const wrapper = mount(component, { attachTo: document.body });
  try {
    for (const triggerIndex of triggerIndexes) {
      const { optionText } = await selectFirstOption(wrapper, triggerIndex);
      expectMultiSelectValue(wrapper, triggerIndex, optionText);
    }
  } finally {
    wrapper.unmount();
  }
}

afterEach(() => {
  document.body.replaceChildren();
});

describe("autocomplete selected value stays visible in the trigger", () => {
  it("shows selected tags in Basic", async () => {
    await exerciseMultiSelectDemo(AutocompleteBasic, [0]);
  });

  it("shows selected tags in BasicZh", async () => {
    await exerciseMultiSelectDemo(AutocompleteBasicZh, [0]);
  });

  it("shows selected tags in Multiple", async () => {
    await exerciseMultiSelectDemo(AutocompleteMultiple, [0]);
  });

  it("shows selected tags in MultipleZh", async () => {
    await exerciseMultiSelectDemo(AutocompleteMultipleZh, [0]);
  });

  it("shows selected tags in both multiple-select variants", async () => {
    await exerciseMultiSelectDemo(AutocompleteVariants, [2, 3]);
  });

  it("shows selected tags in both multiple-select variants (zh)", async () => {
    await exerciseMultiSelectDemo(AutocompleteVariantsZh, [2, 3]);
  });

  it("shows the selected option in a single-select autocomplete", async () => {
    const wrapper = mount(AutocompleteControlledOpen, { attachTo: document.body });
    try {
      const { optionText } = await selectFirstOption(wrapper, 0);
      const value = wrapper.get("[data-slot='autocomplete-value']");
      expect(value.text()).toContain(optionText);
    } finally {
      wrapper.unmount();
    }
  });
});
