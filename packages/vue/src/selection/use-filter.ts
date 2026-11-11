export type FilterSensitivity = "base" | "accent" | "case" | "variant";

export type FilterOptions = {
  sensitivity?: FilterSensitivity;
};

/**
 * Vue port of React Aria's `useFilter`, used by official Autocomplete examples
 * (`import { useFilter } from "@heroui/react"`).
 */
export function useFilter(options: FilterOptions = {}) {
  const sensitivity = options.sensitivity ?? "base";

  function normalize(value: string) {
    if (sensitivity === "base" || sensitivity === "accent") {
      return value.toLocaleLowerCase();
    }
    return value;
  }

  function contains(text: string, input: string) {
    if (!input) return true;
    return normalize(text).includes(normalize(input));
  }

  function startsWith(text: string, input: string) {
    if (!input) return true;
    return normalize(text).startsWith(normalize(input));
  }

  function endsWith(text: string, input: string) {
    if (!input) return true;
    return normalize(text).endsWith(normalize(input));
  }

  return { contains, startsWith, endsWith };
}

export function defaultContains(text: string, input: string) {
  return useFilter({ sensitivity: "base" }).contains(text, input);
}
