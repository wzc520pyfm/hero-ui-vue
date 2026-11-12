import { mount } from "@vue/test-utils";
import { defineComponent, h } from "vue";
import { describe, expect, it } from "vitest";
import { I18nProvider, localeDirection, useLocale } from "./index";

const Probe = defineComponent({
  setup() {
    const { locale, direction } = useLocale();
    return () =>
      h("div", {
        "data-locale": locale.value,
        "data-direction": direction.value,
      });
  },
});

describe("I18nProvider", () => {
  it("provides locale to descendants and nests over a parent provider", () => {
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: "fr-FR" }, () => [
              h(Probe),
              h(I18nProvider, { locale: "ja-JP" }, () => h(Probe)),
            ]);
        },
      }),
    );
    const probes = wrapper.findAll("[data-locale]");
    expect(probes[0]?.attributes("data-locale")).toBe("fr-FR");
    expect(probes[1]?.attributes("data-locale")).toBe("ja-JP");
    wrapper.unmount();
  });

  it("reports RTL direction for Arabic locales", () => {
    expect(localeDirection("ar-EG")).toBe("rtl");
    expect(localeDirection("en-US")).toBe("ltr");
    const wrapper = mount(
      defineComponent({
        setup() {
          return () => h(I18nProvider, { locale: "ar-EG" }, () => h(Probe));
        },
      }),
    );
    expect(wrapper.get("[data-direction]").attributes("data-direction")).toBe("rtl");
    wrapper.unmount();
  });
});
