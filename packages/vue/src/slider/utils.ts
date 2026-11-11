import { defaultLocale } from "../field";
import type { SliderOrientation, SliderValue } from "./context";

export function resolveDirection(): "ltr" | "rtl" {
  if (typeof document === "undefined") return "ltr";
  const dir = document.documentElement.getAttribute("dir") || document.dir;
  return dir === "rtl" ? "rtl" : "ltr";
}

export function toValues(value: SliderValue | undefined, fallback: number[]): number[] {
  if (value == null) return [...fallback];
  return Array.isArray(value) ? [...value] : [value];
}

export function fromValues(values: number[], asArray: boolean): SliderValue {
  return asArray ? [...values] : (values[0] ?? 0);
}

export function snapToStep(value: number, min: number, max: number, step: number): number {
  if (!Number.isFinite(step) || step <= 0) return Math.min(max, Math.max(min, value));
  const snapped = min + Math.round((value - min) / step) * step;
  const precision = Math.max(decimalPlaces(min), decimalPlaces(step));
  const rounded = precision <= 100 ? Number(snapped.toFixed(precision)) : snapped;
  return Math.min(max, Math.max(min, rounded));
}

export function decimalPlaces(value: number): number {
  const [coefficient, exponent = "0"] = value.toString().split("e");
  return Math.max(0, (coefficient!.split(".")[1]?.length ?? 0) - Number(exponent));
}

export function percentOf(value: number, min: number, max: number): number {
  if (min === max) return 0;
  return (value - min) / (max - min);
}

export function valueFromPointer(
  event: PointerEvent,
  track: HTMLElement,
  min: number,
  max: number,
  step: number,
  orientation: SliderOrientation,
  direction: "ltr" | "rtl",
): number {
  const rect = track.getBoundingClientRect();
  let ratio: number;
  if (orientation === "vertical") {
    ratio = 1 - (event.clientY - rect.top) / rect.height;
  } else {
    ratio = (event.clientX - rect.left) / rect.width;
    if (direction === "rtl") ratio = 1 - ratio;
  }
  const raw = min + Math.min(1, Math.max(0, ratio)) * (max - min);
  return snapToStep(raw, min, max, step);
}

export function formatSliderValue(
  value: number,
  locale: string,
  formatOptions?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(locale || defaultLocale(), formatOptions).format(value);
}
