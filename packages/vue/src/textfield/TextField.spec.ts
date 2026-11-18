import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { Description } from "../description";
import { FieldError } from "../field-error";
import { Input } from "../input";
import { Label } from "../label";
import { TextArea } from "../textarea";
import { TextField } from "./TextField";

describe("TextField", () => {
  it("composes Label, Input, Description and wires ids / aria-describedby", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(TextField, { name: "email", fullWidth: true }, () => [
              h(Label, () => "Email"),
              h(Input, { type: "email" }),
              h(Description, () => "We will not share this."),
            ]);
        },
      }),
    );
    const root = wrapper.get("[data-slot='textfield']");
    expect(root.classes()).toEqual(expect.arrayContaining(["textfield", "textfield--full-width"]));
    await nextTick();
    const input = wrapper.get("input");
    const label = wrapper.get("label");
    const description = wrapper.get("[data-slot='description']");
    expect(label.attributes("for")).toBe(input.attributes("id"));
    expect(input.attributes("name")).toBe("email");
    expect(input.attributes("aria-describedby")).toContain(description.attributes("id") ?? "missing-desc-id");
    expect(description.attributes("id")).toBeTruthy();
    expect(input.attributes("data-slot")).toBe("input");
  });

  it("supports v-model and @change with a string value", async () => {
    const value = ref("");
    const changes: string[] = [];
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              TextField,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (v: string) => {
                  value.value = v;
                },
                onChange: (v: string) => changes.push(v),
              },
              () => h(Input),
            );
        },
      }),
    );
    await wrapper.get("input").setValue("Ada");
    expect(value.value).toBe("Ada");
    expect(changes).toEqual(["Ada"]);
  });

  it("shows FieldError only when invalid and inherits variant on Input", async () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          const value = ref("x");
          return () =>
            h(
              TextField,
              {
                modelValue: value.value,
                "onUpdate:modelValue": (v: string) => {
                  value.value = v;
                },
                isInvalid: value.value.length < 3,
                variant: "secondary",
              },
              () => [h(Input), h(FieldError, () => "Too short")],
            );
        },
      }),
    );
    expect(wrapper.get("input").classes()).toContain("input--secondary");
    expect(wrapper.get("[data-slot='field-error']").text()).toBe("Too short");
    expect(wrapper.get("[data-slot='textfield']").attributes("data-invalid")).toBe("true");
    expect(wrapper.get("input").attributes("data-invalid")).toBe("true");
  });

  it("forwards type, minLength, maxLength, and pattern onto Input", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              TextField,
              { type: "email", minLength: 3, maxLength: 12, pattern: ".+@.+", name: "email" },
              () => [h(Input), h(TextArea)],
            );
        },
      }),
    );
    const input = wrapper.get("input");
    expect(input.attributes("type")).toBe("email");
    expect(input.attributes("minlength")).toBe("3");
    expect(input.attributes("maxlength")).toBe("12");
    expect(input.attributes("pattern")).toBe(".+@.+");
    expect(wrapper.get("textarea").attributes("maxlength")).toBe("12");
    expect(wrapper.get("textarea").attributes("minlength")).toBe("3");
  });

  it("lets Input's own type win and accepts a class function", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(
              TextField,
              {
                type: "email",
                isInvalid: true,
                className: (state: { isInvalid: boolean }) => (state.isInvalid ? "field-bad" : ""),
                renderStyle: () => ({ color: "rgb(1, 2, 3)" }),
              },
              () => [h(Input, { type: "text" }), h(TextArea)],
            );
        },
      }),
    );
    expect(wrapper.get("input").attributes("type")).toBe("text");
    expect(wrapper.get("[data-slot='textfield']").classes()).toContain("field-bad");
    expect(wrapper.get("[data-slot='textfield']").attributes("style")).toContain("color");
  });
});
