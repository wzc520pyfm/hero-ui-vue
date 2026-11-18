/** Normalize Vue class bindings to a string for tailwind-variants. */
export function normalizeClass(input: unknown): string | undefined {
  if (!input) return undefined;
  if (typeof input === "string") return input;
  if (Array.isArray(input)) {
    const value = input.map(normalizeClass).filter(Boolean).join(" ");
    return value || undefined;
  }
  if (typeof input === "object") {
    const value = Object.entries(input as Record<string, unknown>)
      .filter(([, on]) => Boolean(on))
      .map(([name]) => name)
      .join(" ");
    return value || undefined;
  }
  return String(input);
}

/** Resolve a string, object, array, or render-prop function into a class string. */
export function resolveUserClass(value: unknown, state?: unknown): string | undefined {
  const resolved = typeof value === "function" ? (value as (input: unknown) => unknown)(state) : value;
  return normalizeClass(resolved);
}

export function omitClass(
  attrs: Record<string, unknown>,
): Record<string, unknown> {
  const rest: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "class") continue;
    rest[key] = value;
  }
  return rest;
}
