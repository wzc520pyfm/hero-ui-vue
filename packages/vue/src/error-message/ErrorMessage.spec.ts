import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { ErrorMessage } from "./ErrorMessage";

describe("ErrorMessage", () => {
  it("always renders official class, data-slot, and alert role", () => {
    const wrapper = mount(ErrorMessage, { slots: { default: "Required" } });
    const el = wrapper.get("[data-slot='error-message']");
    expect(el.classes()).toContain("error-message");
    expect(el.attributes("role")).toBe("alert");
    expect(el.text()).toBe("Required");
  });
});
