import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { Typography } from "./index";

describe("Typography", () => {
  it("maps type to a semantic element and official classes", () => {
    const wrapper = mount(Typography, {
      props: { type: "h2", color: "muted", align: "center", truncate: true },
      slots: { default: "Title" },
    });
    const el = wrapper.get('[data-slot="typography"]');
    expect(el.element.tagName).toBe("H2");
    expect(el.attributes("data-type")).toBe("h2");
    expect(el.classes()).toEqual(
      expect.arrayContaining([
        "typography",
        "typography--h2",
        "typography--color-muted",
        "typography--align-center",
        "typography--truncate",
      ]),
    );
  });

  it("exposes Heading, Paragraph, Code and Prose convenience primitives", () => {
    const heading = mount(Typography.Heading, { props: { level: 3 }, slots: { default: "H" } });
    expect(heading.get('[data-slot="typography"]').element.tagName).toBe("H3");
    const paragraph = mount(Typography.Paragraph, {
      props: { size: "sm", color: "muted" },
      slots: { default: "P" },
    });
    expect(paragraph.get('[data-type="body-sm"]').classes()).toContain("typography--body-sm");
    const code = mount(Typography.Code, { slots: { default: "pnpm add" } });
    expect(code.get('[data-type="code"]').element.tagName).toBe("CODE");
    const prose = mount(Typography.Prose, { slots: { default: "<h1>Prose</h1>" } });
    expect(prose.get('[data-slot="prose"]').classes()).toContain("typography-prose");
  });

  it("uses as to override the default semantic element", () => {
    const wrapper = mount(Typography, {
      props: { type: "h1", as: "h2" },
      slots: { default: "Visual h1" },
    });
    expect(wrapper.get('[data-slot="typography"]').element.tagName).toBe("H2");
    expect(wrapper.get('[data-type="h1"]').classes()).toContain("typography--h1");
  });
});
