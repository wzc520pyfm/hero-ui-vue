import { mount } from "@vue/test-utils";
import { defineComponent, h } from "vue";
import { describe, expect, it } from "vitest";
import { Kbd } from "./index";

describe("Kbd", () => {
  it("maps keyValue to official symbols and titles", () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Kbd, { variant: "light" }, () => [
            h(Kbd.Abbr, { keyValue: "command" }),
            h(Kbd.Content, () => "K"),
          ]);
      },
    });
    const wrapper = mount(Host);
    const root = wrapper.get('[data-slot="kbd"]');
    expect(root.element.tagName).toBe("KBD");
    expect(root.classes()).toEqual(expect.arrayContaining(["kbd", "kbd--light"]));
    const abbr = wrapper.get('[data-slot="kbd-abbr"]');
    expect(abbr.text()).toBe("⌘");
    expect(abbr.attributes("title")).toBe("Command");
    expect(wrapper.get('[data-slot="kbd-content"]').text()).toBe("K");
  });
});
