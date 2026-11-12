/**
 * Color math used by Hero UI Vue color components.
 *
 * Official Hero UI re-exports `parseColor` / `Color` from React Aria Components.
 * `@internationalized/color` is not published on npm (registry 404 as of this port),
 * and `@react-stately/color` / RAC would pull a React runtime, so this module
 * implements the same public Color surface (parse, convert, channel get/set/range)
 * in-tree. Conversions follow the W3C / official RAC formulas.
 */

import type {
  Color,
  ColorAxes,
  ColorChannel,
  ColorChannelRange,
  ColorFormat,
  ColorSpace,
  ColorValue,
} from "./types";
import { colorChannelName, colorHueName, colorName } from "./color-names";

export type {
  Color,
  ColorAxes,
  ColorChannel,
  ColorChannelRange,
  ColorFormat,
  ColorSpace,
  ColorValue,
} from "./types";

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function toFixedNumber(value: number, digits: number): number {
  const pow = 10 ** digits;
  return Math.round(value * pow) / pow;
}

/** Returns the hue value normalized to the range of 0 to 360. */
export function normalizeHue(hue: number): number {
  if (hue === 360) return hue;
  return ((hue % 360) + 360) % 360;
}

function formatNumber(value: number, locale: string, options: Intl.NumberFormatOptions): string {
  try {
    return new Intl.NumberFormat(locale, options).format(value);
  } catch {
    if (options.style === "percent") return `${Math.round(value * 100)}%`;
    if (options.style === "unit" && options.unit === "degree") return `${Math.round(value)}°`;
    return String(value);
  }
}

function spaceForChannel(channel: ColorChannel, fallback: ColorSpace): ColorSpace {
  switch (channel) {
    case "red":
    case "green":
    case "blue":
      return "rgb";
    case "lightness":
      return "hsl";
    case "brightness":
      return "hsb";
    case "hue":
    case "saturation":
      return fallback === "rgb" ? "hsl" : fallback;
    case "alpha":
      return fallback;
  }
}

abstract class ColorBase implements Color {
  abstract toFormat(format: ColorFormat): Color;
  abstract toString(format?: ColorFormat | "css"): string;
  abstract clone(): Color;
  abstract getChannelRange(channel: ColorChannel): ColorChannelRange;
  abstract getColorSpace(): ColorSpace;
  abstract getColorChannels(): [ColorChannel, ColorChannel, ColorChannel];
  abstract readChannel(channel: ColorChannel): number | undefined;
  abstract writeChannel(channel: ColorChannel, value: number): Color;

  toHexInt(): number {
    return this.toFormat("rgb").toHexInt();
  }

  getChannelValue(channel: ColorChannel): number {
    const direct = this.readChannel(channel);
    if (direct !== undefined) return direct;
    const space = spaceForChannel(channel, this.getColorSpace());
    if (space !== this.getColorSpace()) {
      return this.toFormat(space).getChannelValue(channel);
    }
    throw new Error("Unsupported color channel: " + channel);
  }

  withChannelValue(channel: ColorChannel, value: number): Color {
    if (this.readChannel(channel) !== undefined) {
      return this.writeChannel(channel, value);
    }
    const space = spaceForChannel(channel, this.getColorSpace());
    if (space !== this.getColorSpace()) {
      return this.toFormat(space).withChannelValue(channel, value);
    }
    throw new Error("Unsupported color channel: " + channel);
  }

  getColorSpaceAxes(xyChannels: { xChannel?: ColorChannel; yChannel?: ColorChannel }): ColorAxes {
    const { xChannel, yChannel } = xyChannels;
    const channels = this.getColorChannels();
    const xCh = xChannel || channels.find((c) => c !== yChannel)!;
    const yCh = yChannel || channels.find((c) => c !== xCh)!;
    const zCh = channels.find((c) => c !== xCh && c !== yCh)!;
    return { xChannel: xCh, yChannel: yCh, zChannel: zCh };
  }

  formatChannelValue(channel: ColorChannel, locale = "en-US"): string {
    const options = this.getChannelFormatOptions(channel);
    let value = this.getChannelValue(channel);
    if (channel === "saturation" || channel === "lightness" || channel === "brightness") {
      value /= 100;
    }
    return formatNumber(value, locale, options);
  }

  getColorName(locale = "en-US"): string {
    return colorName(this, locale);
  }

  getChannelName(channel: ColorChannel, locale = "en-US"): string {
    return colorChannelName(channel, locale);
  }

  getHueName(locale = "en-US"): string {
    return colorHueName(this, locale);
  }

  getChannelFormatOptions(channel: ColorChannel): Intl.NumberFormatOptions {
    switch (channel) {
      case "red":
      case "green":
      case "blue":
        return { style: "decimal" };
      case "hue":
        return { style: "unit", unit: "degree", unitDisplay: "narrow" };
      case "saturation":
      case "lightness":
      case "brightness":
      case "alpha":
        return { style: "percent" };
      default:
        throw new Error("Unknown color channel: " + channel);
    }
  }
}

class RGBColor extends ColorBase {
  constructor(
    readonly red: number,
    readonly green: number,
    readonly blue: number,
    readonly alpha: number,
  ) {
    super();
  }

  static parse(value: string): RGBColor | undefined {
    let colors: Array<number | undefined> = [];
    if (/^#[\da-f]+$/i.test(value) && [4, 5, 7, 9].includes(value.length)) {
      const values = (value.length < 6 ? value.replace(/[^#]/gi, "$&$&") : value).slice(1).split("");
      while (values.length > 0) {
        colors.push(parseInt(values.splice(0, 2).join(""), 16));
      }
      colors[3] = colors[3] !== undefined ? colors[3]! / 255 : undefined;
    }

    const match = value.match(/^rgba?\((.*)\)$/);
    if (match?.[1]) {
      const parts = match[1].split(",").map((part) => part.trim());
      if (parts.some((part) => part === "" || !Number.isFinite(Number(part)))) {
        return undefined;
      }
      colors = parts.map((part, i) => clamp(Number(part), 0, i < 3 ? 255 : 1));
    }

    if (colors[0] === undefined || colors[1] === undefined || colors[2] === undefined) {
      return undefined;
    }

    return colors.length < 3
      ? undefined
      : new RGBColor(colors[0], colors[1], colors[2], colors[3] ?? 1);
  }

  readChannel(channel: ColorChannel): number | undefined {
    if (channel === "red") return this.red;
    if (channel === "green") return this.green;
    if (channel === "blue") return this.blue;
    if (channel === "alpha") return this.alpha;
    return undefined;
  }

  writeChannel(channel: ColorChannel, value: number): Color {
    const next = this.clone() as RGBColor;
    if (channel === "red") return new RGBColor(value, this.green, this.blue, this.alpha);
    if (channel === "green") return new RGBColor(this.red, value, this.blue, this.alpha);
    if (channel === "blue") return new RGBColor(this.red, this.green, value, this.alpha);
    if (channel === "alpha") return new RGBColor(this.red, this.green, this.blue, value);
    return next;
  }

  toString(format: ColorFormat | "css" = "css"): string {
    const r = Math.round(this.red);
    const g = Math.round(this.green);
    const b = Math.round(this.blue);
    switch (format) {
      case "hex":
        return (
          "#" +
          (r.toString(16).padStart(2, "0") + g.toString(16).padStart(2, "0") + b.toString(16).padStart(2, "0")).toLowerCase()
        );
      case "hexa":
        return (
          "#" +
          (
            r.toString(16).padStart(2, "0") +
            g.toString(16).padStart(2, "0") +
            b.toString(16).padStart(2, "0") +
            Math.round(this.alpha * 255)
              .toString(16)
              .padStart(2, "0")
          ).toLowerCase()
        );
      case "rgb":
        return `rgb(${r}, ${g}, ${b})`;
      case "css":
      case "rgba":
        return `rgba(${r}, ${g}, ${b}, ${this.alpha})`;
      default:
        return this.toFormat(format).toString(format);
    }
  }

  toFormat(format: ColorFormat): Color {
    switch (format) {
      case "hex":
      case "hexa":
      case "rgb":
      case "rgba":
        return this;
      case "hsb":
      case "hsba":
        return this.toHSB();
      case "hsl":
      case "hsla":
        return this.toHSL();
      default:
        throw new Error("Unsupported color conversion: rgb -> " + format);
    }
  }

  toHexInt(): number {
    return (Math.round(this.red) << 16) | (Math.round(this.green) << 8) | Math.round(this.blue);
  }

  private toHSB(): Color {
    const red = this.red / 255;
    const green = this.green / 255;
    const blue = this.blue / 255;
    const min = Math.min(red, green, blue);
    const brightness = Math.max(red, green, blue);
    const chroma = brightness - min;
    const saturation = brightness === 0 ? 0 : chroma / brightness;
    let hue = 0;

    if (chroma !== 0) {
      switch (brightness) {
        case red:
          hue = (green - blue) / chroma + (green < blue ? 6 : 0);
          break;
        case green:
          hue = (blue - red) / chroma + 2;
          break;
        case blue:
          hue = (red - green) / chroma + 4;
          break;
      }
      hue /= 6;
    }

    return new HSBColor(
      toFixedNumber(hue * 360, 2),
      toFixedNumber(saturation * 100, 2),
      toFixedNumber(brightness * 100, 2),
      this.alpha,
    );
  }

  private toHSL(): Color {
    const red = this.red / 255;
    const green = this.green / 255;
    const blue = this.blue / 255;
    const min = Math.min(red, green, blue);
    const max = Math.max(red, green, blue);
    const lightness = (max + min) / 2;
    const chroma = max - min;
    let hue = 0;
    let saturation = 0;

    if (chroma !== 0) {
      saturation = chroma / (lightness < 0.5 ? max + min : 2 - max - min);
      switch (max) {
        case red:
          hue = (green - blue) / chroma + (green < blue ? 6 : 0);
          break;
        case green:
          hue = (blue - red) / chroma + 2;
          break;
        default:
          hue = (red - green) / chroma + 4;
          break;
      }
      hue /= 6;
    }

    return new HSLColor(
      toFixedNumber(hue * 360, 2),
      toFixedNumber(saturation * 100, 2),
      toFixedNumber(lightness * 100, 2),
      this.alpha,
    );
  }

  clone(): Color {
    return new RGBColor(this.red, this.green, this.blue, this.alpha);
  }

  getChannelRange(channel: ColorChannel): ColorChannelRange {
    switch (channel) {
      case "red":
      case "green":
      case "blue":
        return { minValue: 0x0, maxValue: 0xff, step: 0x1, pageSize: 0x11 };
      case "alpha":
        return { minValue: 0, maxValue: 1, step: 0.01, pageSize: 0.1 };
      default:
        return this.toFormat(spaceForChannel(channel, "rgb")).getChannelRange(channel);
    }
  }

  getColorSpace(): ColorSpace {
    return "rgb";
  }

  static colorChannels: [ColorChannel, ColorChannel, ColorChannel] = ["red", "green", "blue"];
  getColorChannels(): [ColorChannel, ColorChannel, ColorChannel] {
    return RGBColor.colorChannels;
  }
}

const HSB_REGEX =
  /hsb\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsba\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d*\.?\d+)\)/;

class HSBColor extends ColorBase {
  constructor(
    readonly hue: number,
    readonly saturation: number,
    readonly brightness: number,
    readonly alpha: number,
  ) {
    super();
  }

  static parse(value: string): HSBColor | undefined {
    const m = value.match(HSB_REGEX);
    if (!m) return undefined;
    const [h, s, b, a] = (m[1] ?? m[2]).split(",").map((n) => Number(n.trim().replace("%", "")));
    return new HSBColor(normalizeHue(h), clamp(s, 0, 100), clamp(b, 0, 100), clamp(a ?? 1, 0, 1));
  }

  readChannel(channel: ColorChannel): number | undefined {
    if (channel === "hue") return this.hue;
    if (channel === "saturation") return this.saturation;
    if (channel === "brightness") return this.brightness;
    if (channel === "alpha") return this.alpha;
    return undefined;
  }

  writeChannel(channel: ColorChannel, value: number): Color {
    if (channel === "hue") return new HSBColor(normalizeHue(value), this.saturation, this.brightness, this.alpha);
    if (channel === "saturation") return new HSBColor(this.hue, clamp(value, 0, 100), this.brightness, this.alpha);
    if (channel === "brightness") return new HSBColor(this.hue, this.saturation, clamp(value, 0, 100), this.alpha);
    if (channel === "alpha") return new HSBColor(this.hue, this.saturation, this.brightness, clamp(value, 0, 1));
    return this.clone();
  }

  toString(format: ColorFormat | "css" = "css"): string {
    switch (format) {
      case "css":
        return this.toHSL().toString("css");
      case "hex":
        return this.toRGB().toString("hex");
      case "hexa":
        return this.toRGB().toString("hexa");
      case "hsb":
        return `hsb(${this.hue}, ${toFixedNumber(this.saturation, 2)}%, ${toFixedNumber(this.brightness, 2)}%)`;
      case "hsba":
        return `hsba(${this.hue}, ${toFixedNumber(this.saturation, 2)}%, ${toFixedNumber(this.brightness, 2)}%, ${this.alpha})`;
      default:
        return this.toFormat(format).toString(format);
    }
  }

  toFormat(format: ColorFormat): Color {
    switch (format) {
      case "hsb":
      case "hsba":
        return this;
      case "hsl":
      case "hsla":
        return this.toHSL();
      case "rgb":
      case "rgba":
      case "hex":
      case "hexa":
        return this.toRGB();
      default:
        throw new Error("Unsupported color conversion: hsb -> " + format);
    }
  }

  private toHSL(): Color {
    const saturation = this.saturation / 100;
    const brightness = this.brightness / 100;
    const lightness = brightness * (1 - saturation / 2);
    const nextSaturation =
      lightness === 0 || lightness === 1
        ? 0
        : (brightness - lightness) / Math.min(lightness, 1 - lightness);
    return new HSLColor(
      toFixedNumber(this.hue, 2),
      toFixedNumber(nextSaturation * 100, 2),
      toFixedNumber(lightness * 100, 2),
      this.alpha,
    );
  }

  private toRGB(): Color {
    const hue = this.hue;
    const saturation = this.saturation / 100;
    const brightness = this.brightness / 100;
    const fn = (n: number, k = (n + hue / 60) % 6) =>
      brightness - saturation * brightness * Math.max(Math.min(k, 4 - k, 1), 0);
    return new RGBColor(
      Math.round(fn(5) * 255),
      Math.round(fn(3) * 255),
      Math.round(fn(1) * 255),
      this.alpha,
    );
  }

  clone(): Color {
    return new HSBColor(this.hue, this.saturation, this.brightness, this.alpha);
  }

  getChannelRange(channel: ColorChannel): ColorChannelRange {
    switch (channel) {
      case "hue":
        return { minValue: 0, maxValue: 360, step: 1, pageSize: 15 };
      case "saturation":
      case "brightness":
        return { minValue: 0, maxValue: 100, step: 1, pageSize: 10 };
      case "alpha":
        return { minValue: 0, maxValue: 1, step: 0.01, pageSize: 0.1 };
      default:
        return this.toFormat(spaceForChannel(channel, "hsb")).getChannelRange(channel);
    }
  }

  getColorSpace(): ColorSpace {
    return "hsb";
  }

  static colorChannels: [ColorChannel, ColorChannel, ColorChannel] = ["hue", "saturation", "brightness"];
  getColorChannels(): [ColorChannel, ColorChannel, ColorChannel] {
    return HSBColor.colorChannels;
  }
}

const HSL_REGEX =
  /hsl\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%)\)|hsla\(([-+]?\d+(?:.\d+)?\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d+(?:.\d+)?%\s*,\s*[-+]?\d*\.?\d+)\)/;

class HSLColor extends ColorBase {
  constructor(
    readonly hue: number,
    readonly saturation: number,
    readonly lightness: number,
    readonly alpha: number,
  ) {
    super();
  }

  static parse(value: string): HSLColor | undefined {
    const m = value.match(HSL_REGEX);
    if (!m) return undefined;
    const [h, s, l, a] = (m[1] ?? m[2]).split(",").map((n) => Number(n.trim().replace("%", "")));
    return new HSLColor(normalizeHue(h), clamp(s, 0, 100), clamp(l, 0, 100), clamp(a ?? 1, 0, 1));
  }

  readChannel(channel: ColorChannel): number | undefined {
    if (channel === "hue") return this.hue;
    if (channel === "saturation") return this.saturation;
    if (channel === "lightness") return this.lightness;
    if (channel === "alpha") return this.alpha;
    return undefined;
  }

  writeChannel(channel: ColorChannel, value: number): Color {
    if (channel === "hue") return new HSLColor(normalizeHue(value), this.saturation, this.lightness, this.alpha);
    if (channel === "saturation") return new HSLColor(this.hue, clamp(value, 0, 100), this.lightness, this.alpha);
    if (channel === "lightness") return new HSLColor(this.hue, this.saturation, clamp(value, 0, 100), this.alpha);
    if (channel === "alpha") return new HSLColor(this.hue, this.saturation, this.lightness, clamp(value, 0, 1));
    return this.clone();
  }

  toString(format: ColorFormat | "css" = "css"): string {
    switch (format) {
      case "hex":
        return this.toRGB().toString("hex");
      case "hexa":
        return this.toRGB().toString("hexa");
      case "hsl":
        return `hsl(${this.hue}, ${toFixedNumber(this.saturation, 2)}%, ${toFixedNumber(this.lightness, 2)}%)`;
      case "css":
      case "hsla":
        return `hsla(${this.hue}, ${toFixedNumber(this.saturation, 2)}%, ${toFixedNumber(this.lightness, 2)}%, ${this.alpha})`;
      default:
        return this.toFormat(format).toString(format);
    }
  }

  toFormat(format: ColorFormat): Color {
    switch (format) {
      case "hsl":
      case "hsla":
        return this;
      case "hsb":
      case "hsba":
        return this.toHSB();
      case "rgb":
      case "rgba":
      case "hex":
      case "hexa":
        return this.toRGB();
      default:
        throw new Error("Unsupported color conversion: hsl -> " + format);
    }
  }

  private toHSB(): Color {
    const saturation = this.saturation / 100;
    const lightness = this.lightness / 100;
    const brightness = lightness + saturation * Math.min(lightness, 1 - lightness);
    const nextSaturation = brightness === 0 ? 0 : 2 * (1 - lightness / brightness);
    return new HSBColor(
      toFixedNumber(this.hue, 2),
      toFixedNumber(nextSaturation * 100, 2),
      toFixedNumber(brightness * 100, 2),
      this.alpha,
    );
  }

  private toRGB(): Color {
    const hue = this.hue;
    const saturation = this.saturation / 100;
    const lightness = this.lightness / 100;
    const a = saturation * Math.min(lightness, 1 - lightness);
    const fn = (n: number, k = (n + hue / 30) % 12) =>
      lightness - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return new RGBColor(
      Math.round(fn(0) * 255),
      Math.round(fn(8) * 255),
      Math.round(fn(4) * 255),
      this.alpha,
    );
  }

  clone(): Color {
    return new HSLColor(this.hue, this.saturation, this.lightness, this.alpha);
  }

  getChannelRange(channel: ColorChannel): ColorChannelRange {
    switch (channel) {
      case "hue":
        return { minValue: 0, maxValue: 360, step: 1, pageSize: 15 };
      case "saturation":
      case "lightness":
        return { minValue: 0, maxValue: 100, step: 1, pageSize: 10 };
      case "alpha":
        return { minValue: 0, maxValue: 1, step: 0.01, pageSize: 0.1 };
      default:
        return this.toFormat(spaceForChannel(channel, "hsl")).getChannelRange(channel);
    }
  }

  getColorSpace(): ColorSpace {
    return "hsl";
  }

  static colorChannels: [ColorChannel, ColorChannel, ColorChannel] = ["hue", "saturation", "lightness"];
  getColorChannels(): [ColorChannel, ColorChannel, ColorChannel] {
    return HSLColor.colorChannels;
  }
}

/** Parses a color from a string value. Throws an error if the string could not be parsed. */
export function parseColor(value: string): Color {
  const res = RGBColor.parse(value) || HSBColor.parse(value) || HSLColor.parse(value);
  if (res) return res;
  throw new Error("Invalid color value: " + value);
}

export function normalizeColor(value: ColorValue): Color {
  return typeof value === "string" ? parseColor(value) : value;
}

export function tryParseColor(value: string): Color | null {
  try {
    return parseColor(value);
  } catch {
    return null;
  }
}

/** Returns a list of color channels for a given color space. */
export function getColorChannels(colorSpace: ColorSpace): [ColorChannel, ColorChannel, ColorChannel] {
  switch (colorSpace) {
    case "rgb":
      return RGBColor.colorChannels;
    case "hsl":
      return HSLColor.colorChannels;
    case "hsb":
      return HSBColor.colorChannels;
  }
}

export function colorsEqual(a: ColorValue, b: ColorValue): boolean {
  const left = normalizeColor(a).toFormat("rgb");
  const right = normalizeColor(b).toFormat("rgb");
  return (
    left.toHexInt() === right.toHexInt() &&
    Math.abs(left.getChannelValue("alpha") - right.getChannelValue("alpha")) < 0.001
  );
}

/** Relative luminance in 0–1, using sRGB coefficients on 0–255 channels. */
export function getColorLuminance(color: ColorValue): number {
  const rgb = normalizeColor(color).toFormat("rgb");
  const r = rgb.getChannelValue("red");
  const g = rgb.getChannelValue("green");
  const b = rgb.getChannelValue("blue");
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

export function toColor(value: ColorValue | null | undefined, fallback?: ColorValue): Color | null {
  if (value == null || value === "") {
    return fallback == null ? null : normalizeColor(fallback);
  }
  try {
    return normalizeColor(value);
  } catch {
    return fallback == null ? null : normalizeColor(fallback);
  }
}
