export type FilterSensitivity = "base" | "accent" | "case" | "variant";

export type FilterOptions = {
  sensitivity?: FilterSensitivity;
  locale?: string;
};

/**
 * Vue port of React Aria's `useFilter` (`Intl.Collator` with `usage: "search"`),
 * used by official Autocomplete examples.
 * `sensitivity: "base"` ignores case and accents; `"accent"` ignores case but
 * treats accents as different — the previous toLocaleLowerCase path treated
 * those two the same.
 */
export function useFilter(options: FilterOptions = {}) {
  const sensitivity = options.sensitivity ?? "base";
  const collator = new Intl.Collator(options.locale, { usage: "search", sensitivity });

  function compareSlice(left: string, right: string) {
    return collator.compare(left, right) === 0;
  }

  function contains(text: string, input: string) {
    if (!input) return true;
    const length = input.length;
    for (let index = 0; index + length <= text.length; index += 1) {
      if (compareSlice(text.slice(index, index + length), input)) return true;
    }
    return false;
  }

  function startsWith(text: string, input: string) {
    if (!input) return true;
    return compareSlice(text.slice(0, input.length), input);
  }

  function endsWith(text: string, input: string) {
    if (!input) return true;
    return compareSlice(text.slice(text.length - input.length), input);
  }

  return { contains, startsWith, endsWith };
}

export function defaultContains(text: string, input: string) {
  return useFilter({ sensitivity: "base" }).contains(text, input);
}
