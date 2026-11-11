import { mount } from "@vue/test-utils";
import { defineComponent, h } from "vue";
import { describe, expect, it } from "vitest";
import { Alert } from "./index";

describe("Alert", () => {
  it("renders compound slots, status class and default indicator icon", () => {
    const Host = defineComponent({
      setup() {
        return () =>
          h(Alert, { status: "danger" }, () => [
            h(Alert.Indicator),
            h(Alert.Content, () => [
              h(Alert.Title, () => "Unable to connect"),
              h(Alert.Description, () => "Please retry."),
            ]),
          ]);
      },
    });
    const wrapper = mount(Host);
    expect(wrapper.get('[data-slot="alert-root"]').classes()).toEqual(
      expect.arrayContaining(["alert", "alert--danger"]),
    );
    expect(wrapper.get('[data-slot="alert-root"]').attributes("role")).toBe("alert");
    expect(wrapper.get('[data-slot="alert-indicator"]').find("svg").exists()).toBe(true);
    expect(wrapper.get('[data-slot="alert-title"]').text()).toBe("Unable to connect");
    expect(wrapper.get('[data-slot="alert-description"]').text()).toBe("Please retry.");
  });

  it("allows a custom indicator", () => {
    const wrapper = mount(Alert, {
      slots: {
        default: '<AlertIndicator><span data-test="custom">!</span></AlertIndicator>',
      },
      global: { components: { AlertIndicator: Alert.Indicator } },
    });
    expect(wrapper.get("[data-test='custom']").text()).toBe("!");
    expect(wrapper.get('[data-slot="alert-indicator"]').find("svg").exists()).toBe(false);
  });
});
