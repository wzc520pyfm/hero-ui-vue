import { defaultLocale } from "../field";

export function resolveLocale(locale?: string): string {
  return locale || defaultLocale();
}

export function formatNumber(
  value: number | undefined,
  locale: string,
  formatOptions?: Intl.NumberFormatOptions,
): string {
  if (value == null || !Number.isFinite(value)) return "";
  return new Intl.NumberFormat(locale, formatOptions).format(value);
}

export function parseNumber(input: string, locale: string): number | undefined {
  const trimmed = input.trim();
  if (!trimmed) return undefined;
  const parts = new Intl.NumberFormat(locale).formatToParts(12345.6);
  const group = parts.find((part) => part.type === "group")?.value ?? ",";
  const decimal = parts.find((part) => part.type === "decimal")?.value ?? ".";
  const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let normalized = trimmed.replace(/\s/g, "");
  if (group) normalized = normalized.replace(new RegExp(escape(group), "g"), "");
  if (decimal && decimal !== ".") normalized = normalized.replace(decimal, ".");
  // Strip leftover currency / unit symbols while keeping sign, digits, and dot.
  normalized = normalized.replace(/[^0-9.+-]/g, "");
  if (!normalized || normalized === "-" || normalized === "." || normalized === "+" ) {
    return undefined;
  }
  const next = Number(normalized);
  return Number.isFinite(next) ? next : undefined;
}

export function clampNumber(
  value: number,
  min?: number,
  max?: number,
): number {
  let next = value;
  if (min != null && next < min) next = min;
  if (max != null && next > max) next = max;
  return next;
}

export function stepValue(
  value: number | undefined,
  step: number,
  direction: 1 | -1,
  min?: number,
  max?: number,
): number {
  const base = value ?? (direction > 0 ? (min ?? 0) : (max ?? 0));
  const next = base + step * direction;
  return clampNumber(next, min, max);
}
