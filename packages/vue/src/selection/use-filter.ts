import { useLocale } from "../i18n";
import { cachedCollator } from "../i18n/use-collator";

export type FilterSensitivity = "base" | "accent" | "case" | "variant";

/**
 * Sensitivity subset of the options `useFilter` forwards to the search collator.
 * Locale comes from `useLocale()` (`I18nProvider`, then the runtime default),
 * matching React Aria `useCollator`.
 */
export type FilterOptions = {
  sensitivity?: FilterSensitivity;
};

function startsWith(collator: Intl.Collator, string: string, substring: string) {
  if (substring.length === 0) {
    return true;
  }

  // Normalize both strings so we can slice safely. Official `useFilter` does this
  // before comparing; `Intl.Collator` does not repair a slice that splits a character.
  string = string.normalize("NFC");
  substring = substring.normalize("NFC");
  return collator.compare(string.slice(0, substring.length), substring) === 0;
}

function endsWith(collator: Intl.Collator, string: string, substring: string) {
  if (substring.length === 0) {
    return true;
  }

  string = string.normalize("NFC");
  substring = substring.normalize("NFC");
  return collator.compare(string.slice(-substring.length), substring) === 0;
}

function contains(collator: Intl.Collator, string: string, substring: string) {
  if (substring.length === 0) {
    return true;
  }

  string = string.normalize("NFC");
  substring = substring.normalize("NFC");

  const sliceLen = substring.length;
  for (let scan = 0; scan + sliceLen <= string.length; scan++) {
    const slice = string.slice(scan, scan + sliceLen);
    if (collator.compare(substring, slice) === 0) {
      return true;
    }
  }

  return false;
}

/**
 * Vue port of React Aria `useFilter` (react-aria 3.53.1,
 * `packages/react-aria/src/i18n/useFilter.ts`).
 * The collator is `cachedCollator(locale, { usage: "search", ...options })`,
 * the same module cache as `useCollator`. Comparisons NFC-normalize both strings.
 */
export function useFilter(options: Intl.CollatorOptions = {}) {
  const { locale } = useLocale();
  const collatorOptions: Intl.CollatorOptions = {
    usage: "search",
    ...options,
  };

  function collator() {
    return cachedCollator(locale.value, collatorOptions);
  }

  // `useCollator` resolves during render. Read once here so the cache entry
  // exists when `useFilter` is called, then read again while filtering so a
  // later locale change reuses the entry for the new locale.
  collator();

  return {
    startsWith(string: string, substring: string) {
      return startsWith(collator(), string, substring);
    },
    endsWith(string: string, substring: string) {
      return endsWith(collator(), string, substring);
    },
    contains(string: string, substring: string) {
      return contains(collator(), string, substring);
    },
  };
}
