import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { Separator } from "./Separator";

describe("Separator", () => {
  it("applies orientation and variant classes with separator semantics", () => {
    const wrapper = mount(Separator, { props: { orientation: "vertical", variant: "secondary" } });
    const el = wrapper.get('[data-slot="separator"]');
    expect(el.classes()).toEqual(
      expect.arrayContaining(["separator", "separator--vertical", "separator--secondary"]),
    );
    expect(el.attributes("role")).toBe("separator");
    expect(el.attributes("aria-orientation")).toBe("vertical");
    expect(el.attributes("data-orientation")).toBe("vertical");
  });

  it("hides decorative separators from assistive technology", async () => {
    const wrapper = mount(Separator, { props: { isDecorative: true } });
    const el = wrapper.get('[data-slot="separator"]');
    expect(el.attributes("role")).toBe("presentation");
    expect(el.attributes("aria-hidden")).toBe("true");
    expect(el.attributes("aria-orientation")).toBeUndefined();
  });
});
