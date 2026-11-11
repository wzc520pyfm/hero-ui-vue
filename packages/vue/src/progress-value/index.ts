import { defaultLocale } from "../field";

export function clampProgress(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  if (max === min) return min;
  return Math.min(max, Math.max(min, value));
}

export function progressPercentage(value: number, min: number, max: number): number {
  if (max === min) return 0;
  return ((clampProgress(value, min, max) - min) / (max - min)) * 100;
}

export const defaultProgressFormat: Intl.NumberFormatOptions = { style: "percent" };

export function formatProgressValue(
  value: number,
  min: number,
  max: number,
  formatOptions: Intl.NumberFormatOptions = defaultProgressFormat,
  locale?: string,
): string {
  const ratio = max === min ? 0 : (clampProgress(value, min, max) - min) / (max - min);
  const input = formatOptions.style === "percent" ? ratio : value;
  try {
    return new Intl.NumberFormat(locale || defaultLocale(), formatOptions).format(input);
  } catch {
    return String(value);
  }
}

export type ProgressRenderProps = {
  percentage: number;
  valueText: string;
  value: number;
  minValue: number;
  maxValue: number;
  isDisabled: boolean;
  isIndeterminate?: boolean;
};
