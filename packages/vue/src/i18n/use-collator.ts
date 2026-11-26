/**
 * Module cache from React Aria `useCollator` (react-aria 3.53.1,
 * `packages/react-aria/src/i18n/useCollator.ts`).
 * One `Intl.Collator` is reused for a locale and a set of options.
 * Callers pass the locale from `useLocale()` (I18nProvider, then the runtime default).
 * This is not a public package export.
 */
const cache = new Map<string, Intl.Collator>();

export function cachedCollator(locale: string, options?: Intl.CollatorOptions): Intl.Collator {
  const cacheKey =
    locale +
    (options
      ? Object.entries(options)
          .sort((a, b) => (a[0] < b[0] ? -1 : 1))
          .join()
      : "");
  const cached = cache.get(cacheKey);
  if (cached) return cached;
  const formatter = new Intl.Collator(locale, options);
  cache.set(cacheKey, formatter);
  return formatter;
}
