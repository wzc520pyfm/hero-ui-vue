import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick } from "vue";
import { Button } from "../button/Button";
import { FieldError } from "../field-error/FieldError";
import { Input } from "../input/Input";
import { Label } from "../label/Label";
import { TextField } from "../textfield/TextField";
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

  it("renders a form landmark with aria-label and nests fields", () => {
    const wrapper = mount(Form, {
      attrs: { "aria-label": "Profile" },
      slots: {
        default: () =>
          h(TextField, { name: "name" }, () => [
            h(Label, null, () => "Your name"),
            h(Input),
          ]),
      },
    });

    expect(wrapper.get("form").attributes("aria-label")).toBe("Profile");
    expect(wrapper.get("input[name='name']").exists()).toBe(true);
    expect(wrapper.text()).toContain("Your name");
  });

  it("calls @submit with a submit event", async () => {
    const onSubmit = vi.fn((event: Event) => {
      event.preventDefault();
    });

    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(Form, { "aria-label": "Profile", onSubmit }, () => [
              h(TextField, { name: "name", defaultValue: "Ada" }, () => [
                h(Label, null, () => "Your name"),
                h(Input),
              ]),
              h(Button, { type: "submit" }, () => "Save"),
            ]);
        },
      }),
      { attachTo: document.body },
    );

    await wrapper.get("button[type='submit']").element.click();
    await nextTick();
    expect(onSubmit).toHaveBeenCalledTimes(1);
    wrapper.unmount();
  });

  it("renders validationErrors on nested FieldError", async () => {
    const wrapper = mount(Form, {
      attrs: { "aria-label": "Profile" },
      props: {
        validationErrors: { name: "Name is required" },
      },
      slots: {
        default: () =>
          h(TextField, { name: "name" }, () => [
            h(Label, null, () => "Your name"),
            h(Input),
            h(FieldError),
          ]),
      },
    });

    await nextTick();
    expect(wrapper.text()).toContain("Name is required");
    expect(wrapper.find("[data-slot='field-error']").exists()).toBe(true);
  });
});
