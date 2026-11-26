import { mount } from "@vue/test-utils";
import { defineComponent, h, nextTick, ref } from "vue";
import { describe, expect, it, vi } from "vitest";
import { I18nProvider } from "../i18n";
import { cachedCollator } from "../i18n/use-collator";
import { useFilter, type FilterOptions } from "./use-filter";

function mountFilter(locale: string, options?: FilterOptions) {
  let filter!: ReturnType<typeof useFilter>;
  const wrapper = mount(
    defineComponent({
      setup() {
        return () =>
          h(I18nProvider, { locale }, () =>
            h(
              defineComponent({
                setup() {
                  filter = useFilter(options);
                  return () => h("div");
                },
              }),
            ),
          );
      },
    }),
  );
  return { filter, wrapper };
}

describe("useFilter", () => {
  it("treats base sensitivity as accent-insensitive and accent as accent-sensitive", () => {
    const base = mountFilter("en-US", { sensitivity: "base" });
    const accent = mountFilter("en-US", { sensitivity: "accent" });
    expect(base.filter.contains("Café", "cafe")).toBe(true);
    expect(accent.filter.contains("Café", "cafe")).toBe(false);
    expect(accent.filter.contains("Café", "Café")).toBe(true);
    expect(base.filter.startsWith("Café au lait", "cafe")).toBe(true);
    expect(accent.filter.startsWith("Café au lait", "cafe")).toBe(false);
    expect(base.filter.endsWith("the Café", "cafe")).toBe(true);
    expect(accent.filter.endsWith("the Café", "cafe")).toBe(false);
    base.wrapper.unmount();
    accent.wrapper.unmount();
  });

  it("reuses the module collator cache for the locale and search options", () => {
    const RealCollator = Intl.Collator;
    const created: { locales: unknown; options?: Intl.CollatorOptions; collator: Intl.Collator }[] =
      [];
    const spy = vi.spyOn(Intl, "Collator").mockImplementation(((
      locales?: Intl.LocalesArgument,
      options?: Intl.CollatorOptions,
    ) => {
      const collator = new RealCollator(locales, options);
      created.push({ locales, options, collator });
      return collator;
    }) as unknown as typeof Intl.Collator);

    const locale = "en-US-x-filter-a";
    function forLocale() {
      return created.filter((entry) => entry.locales === locale);
    }
    try {
      const first = mountFilter(locale, { sensitivity: "base" });
      expect(forLocale()).toHaveLength(1);
      expect(forLocale()[0]?.options).toEqual({ usage: "search", sensitivity: "base" });
      const shared = cachedCollator(locale, { sensitivity: "base", usage: "search" });
      const second = mountFilter(locale, { sensitivity: "base" });
      expect(forLocale()).toHaveLength(1);
      expect(shared).toBe(forLocale()[0]?.collator);
      expect(first.filter.contains("Café", "cafe")).toBe(true);
      expect(second.filter.contains("Café", "cafe")).toBe(true);

      const accent = mountFilter(locale, { sensitivity: "accent" });
      expect(forLocale()).toHaveLength(2);
      expect(forLocale()[1]?.options).toEqual({ usage: "search", sensitivity: "accent" });
      expect(accent.filter.contains("Café", "cafe")).toBe(false);
      first.wrapper.unmount();
      second.wrapper.unmount();
      accent.wrapper.unmount();
    } finally {
      spy.mockRestore();
    }
  });

  it("follows the current I18nProvider locale when the collator is reused", async () => {
    const RealCollator = Intl.Collator;
    const created: unknown[] = [];
    const spy = vi.spyOn(Intl, "Collator").mockImplementation(((
      locales?: Intl.LocalesArgument,
      options?: Intl.CollatorOptions,
    ) => {
      created.push(locales);
      return new RealCollator(locales, options);
    }) as unknown as typeof Intl.Collator);

    const locale = ref("en-US-x-filter-b");
    let filter!: ReturnType<typeof useFilter>;
    const wrapper = mount(
      defineComponent({
        setup() {
          return () =>
            h(I18nProvider, { locale: locale.value }, () =>
              h(
                defineComponent({
                  setup() {
                    filter = useFilter({ sensitivity: "base" });
                    return () => h("div");
                  },
                }),
              ),
            );
        },
      }),
    );
    try {
      filter.contains("Café", "cafe");
      expect(created.filter((entry) => entry === "en-US-x-filter-b")).toHaveLength(1);
      locale.value = "en-US-x-filter-c";
      await nextTick();
      filter.contains("Café", "cafe");
      expect(created.filter((entry) => entry === "en-US-x-filter-c")).toHaveLength(1);
      filter.contains("Café", "caf");
      expect(created.filter((entry) => entry === "en-US-x-filter-c")).toHaveLength(1);
      expect(created.filter((entry) => entry === "en-US-x-filter-b")).toHaveLength(1);
    } finally {
      spy.mockRestore();
      wrapper.unmount();
    }
  });

  it("normalizes both strings to NFC before comparing slices", () => {
    const { filter, wrapper } = mountFilter("en-US", { sensitivity: "accent" });
    const composed = "\u00e9";
    const decomposed = "e\u0301";
    expect(filter.startsWith(decomposed, composed)).toBe(true);
    expect(filter.startsWith(composed, decomposed)).toBe(true);
    expect(filter.endsWith(`caf${decomposed}`, composed)).toBe(true);
    expect(filter.endsWith(`caf${composed}`, decomposed)).toBe(true);
    expect(filter.contains(decomposed, composed)).toBe(true);
    expect(filter.contains(`caf${decomposed}`, `f${composed}`)).toBe(true);
    expect(filter.contains(`caf${composed}`, `f${decomposed}`)).toBe(true);
    expect(filter.contains("Café", "")).toBe(true);
    expect(filter.startsWith("Café", "")).toBe(true);
    expect(filter.endsWith("Café", "")).toBe(true);
    wrapper.unmount();
  });
});
