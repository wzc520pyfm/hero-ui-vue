import { computed, defineComponent, inject, provide, type ComputedRef, type InjectionKey, type PropType } from "vue";
import { defaultLocale } from "../calendar-core/utils";

export type TextDirection = "ltr" | "rtl";

export type I18nContext = {
  locale: ComputedRef<string | undefined>;
};

export const i18nContextKey: InjectionKey<I18nContext> = Symbol("hero-ui-vue.i18n");

export function localeDirection(locale: string): TextDirection {
  try {
    const resolved = new Intl.Locale(locale) as Intl.Locale & {
      textInfo?: { direction?: string };
    };
    if (resolved.textInfo?.direction === "rtl") return "rtl";
    if (resolved.textInfo?.direction === "ltr") return "ltr";
    const language = resolved.language || locale;
    return /^(ar|he|fa|ur|yi|ckb|ps|ug)$/i.test(language) ? "rtl" : "ltr";
  } catch {
    return "ltr";
  }
}

export function useI18n() {
  return inject(i18nContextKey, null);
}

/** Resolve a component locale prop, then I18nProvider, then the runtime default. */
export function resolveLocale(locale?: string | null) {
  return locale || useI18n()?.locale.value || defaultLocale();
}

/**
 * Official Hero UI documents RAC `I18nProvider` for locale
 * (including Unicode calendar extensions). This Vue mapping is provide/inject.
 * Descendants resolve locale through it for calendars, date and time fields,
 * number fields, and sliders. Empty date segments use that locale's placeholders
 * instead of always showing English `yyyy` / `mm` / `dd`. It does not import React.
 */
export function useLocale() {
  const i18n = useI18n();
  const locale = computed(() => i18n?.locale.value || defaultLocale());
  const direction = computed(() => localeDirection(locale.value));
  return { locale, direction };
}

export const I18nProvider = defineComponent({
  name: "HeroI18nProvider",
  props: {
    locale: { type: String as PropType<string | undefined>, default: undefined },
  },
  setup(props, { slots }) {
    const parent = inject(i18nContextKey, null);
    provide(i18nContextKey, {
      locale: computed(() => props.locale || parent?.locale.value),
    });
    return () => slots.default?.();
  },
});
