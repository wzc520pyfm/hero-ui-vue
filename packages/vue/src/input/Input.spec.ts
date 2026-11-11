import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { nextTick, ref } from "vue";
import { Input } from "./Input";

describe("Input", () => {
  it("applies official variant classes and data-slot", () => {
    const wrapper = mount(Input, {
      props: { variant: "secondary", fullWidth: true, placeholder: "Name" },
    });
    const el = wrapper.get("input");
    expect(el.attributes("data-slot")).toBe("input");
    expect(el.attributes("type")).toBe("text");
    expect(el.attributes("placeholder")).toBe("Name");
    expect(el.classes()).toEqual(
      expect.arrayContaining(["input", "input--secondary", "input--full-width"]),
    );
    expect(el.attributes("data-disabled")).toBeUndefined();
  });

  it("supports v-model and omits disabled data attr until disabled", async () => {
    const value = ref("hello");
    const wrapper = mount(Input, {
      props: {
        modelValue: value.value,
        "onUpdate:modelValue": (v: string) => {
          value.value = v;
        },
      },
    });
    const input = wrapper.get("input");
    expect((input.element as HTMLInputElement).value).toBe("hello");
    await input.setValue("world");
    expect(value.value).toBe("world");

    await wrapper.setProps({ disabled: true });
    expect(wrapper.get("input").attributes("data-disabled")).toBe("true");
    expect(wrapper.get("input").attributes("disabled")).toBeDefined();
  });
});
