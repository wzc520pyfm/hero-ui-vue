import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { TextArea } from "./TextArea";

describe("TextArea", () => {
  it("applies official classes, default rows, and data-slot", () => {
    const wrapper = mount(TextArea, {
      props: { variant: "primary", rows: 5, defaultValue: "notes" },
    });
    const el = wrapper.get("textarea");
    expect(el.attributes("data-slot")).toBe("textarea");
    expect(el.attributes("rows")).toBe("5");
    expect(el.classes()).toEqual(expect.arrayContaining(["textarea", "textarea--primary"]));
    expect((el.element as HTMLTextAreaElement).value).toBe("notes");
  });
});
