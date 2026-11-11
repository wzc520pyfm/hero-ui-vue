import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { Switch } from "./index";
import { SwitchGroup } from "../switch-group";

describe("Switch", () => {
  it("toggles v-model:is-selected and sizes, and SwitchGroup is layout-only", async () => {
    const on = ref(false);
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(SwitchGroup, { orientation: "horizontal" }, () =>
              h(
                Switch,
                {
                  isSelected: on.value,
                  "onUpdate:isSelected": (v: boolean) => {
                    on.value = v;
                  },
                  size: "lg",
                },
                () =>
                  h(Switch.Content, () => [
                    h(Switch.Control, () => h(Switch.Thumb)),
                    "Notifications",
                  ]),
              ),
            );
        },
      }),
    );
    expect(wrapper.get("[data-slot='switch-group']").classes()).toEqual(
      expect.arrayContaining(["switch-group", "switch-group--horizontal"]),
    );
    expect(wrapper.get("[data-slot='switch-group-items']").exists()).toBe(true);
    const root = wrapper.get("[data-slot='switch']");
    expect(root.classes()).toContain("switch--lg");
    expect(root.attributes("data-selected")).toBeUndefined();
    const content = wrapper.get("[data-slot='switch-content']");
    content.element.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0, pointerId: 1 }));
    content.element.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, button: 0, pointerId: 1 }));
    await nextTick();
    expect(on.value).toBe(true);
  });
});
