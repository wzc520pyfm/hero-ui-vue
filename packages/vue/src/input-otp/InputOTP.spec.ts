import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { InputOTP, REGEXP_ONLY_DIGITS } from "./index";

describe("InputOTP", () => {
  it("fills slots, emits complete, and sets official data attributes", async () => {
    const value = ref("");
    const completed: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              InputOTP,
              {
                maxLength: 4,
                modelValue: value.value,
                "onUpdate:modelValue": (v: string) => {
                  value.value = v;
                },
                onComplete: (v: string) => completed.push(v),
                pattern: REGEXP_ONLY_DIGITS,
                variant: "secondary",
              },
              () => [
                h(InputOTP.Group, () => [
                  h(InputOTP.Slot, { index: 0 }),
                  h(InputOTP.Slot, { index: 1 }),
                  h(InputOTP.Separator),
                  h(InputOTP.Slot, { index: 2 }),
                  h(InputOTP.Slot, { index: 3 }),
                ]),
              ],
            );
        },
      }),
    );
    expect(wrapper.get("[data-slot='input-otp']").classes()).toEqual(
      expect.arrayContaining(["input-otp", "input-otp--secondary"]),
    );
    const hidden = wrapper.get("[data-slot='input-otp-input']");
    await hidden.setValue("1234");
    await nextTick();
    expect(value.value).toBe("1234");
    expect(completed).toEqual(["1234"]);
    const slots = wrapper.findAll("[data-slot='input-otp-slot']");
    expect(slots).toHaveLength(4);
    expect(slots[0].attributes("data-filled")).toBe("true");
    expect(wrapper.get("[data-slot='input-otp-separator']").exists()).toBe(true);
  });
});
