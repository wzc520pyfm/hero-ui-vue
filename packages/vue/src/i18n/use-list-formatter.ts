/**
 * Module cache from React Aria `useListFormatter` (react-aria 3.53.1,
 * `packages/react-aria/src/i18n/useListFormatter.tsx`).
 * One `Intl.ListFormat` is reused for a locale and a set of options.
 * Callers pass the locale from `useLocale()` (I18nProvider, then the runtime default).
 * This is not a public package export.
 */
import { computed, type ComputedRef } from "vue";
import { useLocale } from "./I18nProvider";

const cache = new Map<string, Intl.ListFormat>();

export function cachedListFormatter(
  locale: string,
  options?: Intl.ListFormatOptions,
): Intl.ListFormat {
  const cacheKey =
    locale +
    (options
      ? Object.entries(options)
          .sort((a, b) => (a[0] < b[0] ? -1 : 1))
          .join()
      : "");
  const cached = cache.get(cacheKey);
  if (cached) return cached;
  const formatter = new Intl.ListFormat(locale, options);
  cache.set(cacheKey, formatter);
  return formatter;
}

/**
 * Provides localized list formatting for the current locale. Automatically updates
 * when the locale changes, and handles caching of the list formatter for performance.
 */
export function useListFormatter(
  options: Intl.ListFormatOptions = {},
): ComputedRef<Intl.ListFormat> {
  const { locale } = useLocale();
  return computed(() => cachedListFormatter(locale.value, options));
}
