import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { Form } from "./Form";

describe("Form", () => {
  it("renders a form element and forwards native attributes", () => {
    const wrapper = mount(Form, {
      props: { action: "/submit", method: "post", encType: "multipart/form-data" },
      slots: { default: "<button type='submit'>Go</button>" },
    });
    const form = wrapper.get("form");
    expect(form.attributes("action")).toBe("/submit");
    expect(form.attributes("method")).toBe("post");
    expect(form.attributes("enctype")).toBe("multipart/form-data");
    expect(form.attributes("novalidate")).toBeUndefined();
  });

  it("sets novalidate when validationBehavior is aria", () => {
    const wrapper = mount(Form, {
      props: { validationBehavior: "aria" },
    });
    expect(wrapper.get("form").attributes("novalidate")).toBeDefined();
  });

  it("emits submit", async () => {
    const wrapper = mount(Form, {
      slots: { default: "<button type='submit'>Go</button>" },
    });
    await wrapper.get("form").trigger("submit");
    expect(wrapper.emitted("submit")).toHaveLength(1);
  });
});
