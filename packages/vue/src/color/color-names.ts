/**
 * In-tree color naming used by `Color.getColorName()`, `getHueName()`, and
 * `getChannelName()`. The OKLCH classification and English strings follow the
 * Apache-2.0 algorithm published in Adobe React Spectrum's Color implementation
 * (`@react-stately/color`, simplified color naming for accessibility). This
 * file does not import `@react-stately/color`, RAC, or `@internationalized/color`.
 */
import type { Color, ColorChannel } from "./types";

const ORANGE_LIGHTNESS_THRESHOLD = 0.68;
const MAX_DARK_LIGHTNESS = 0.55;
const GRAY_THRESHOLD = 0.001;
const OKLCH_HUES: [number, string][] = [
  [0, "pink"],
  [15, "red"],
  [48, "orange"],
  [94, "yellow"],
  [124, "green"],
  [180, "cyan"],
  [264, "blue"],
  [284, "purple"],
  [320, "magenta"],
  [349, "pink"],
];

const EN_US: Record<string, string> = {
  hue: "Hue",
  saturation: "Saturation",
  lightness: "Lightness",
  brightness: "Brightness",
  red: "Red",
  green: "Green",
  blue: "Blue",
  alpha: "Alpha",
  colorName: "{transparency} {lightness} {chroma} {hue}",
  transparency: "{percent} transparent",
  "very dark": "very dark",
  dark: "dark",
  light: "light",
  "very light": "very light",
  pale: "pale",
  grayish: "grayish",
  vibrant: "vibrant",
  black: "black",
  white: "white",
  gray: "gray",
  pink: "pink",
  "pink red": "pink red",
  "red orange": "red orange",
  brown: "brown",
  orange: "orange",
  "orange yellow": "orange yellow",
  "brown yellow": "brown yellow",
  yellow: "yellow",
  "yellow green": "yellow green",
  "green cyan": "green cyan",
  cyan: "cyan",
  "cyan blue": "cyan blue",
  "blue purple": "blue purple",
  purple: "purple",
  "purple magenta": "purple magenta",
  magenta: "magenta",
  "magenta pink": "magenta pink",
};

function message(key: string, locale: string): string {
  const value = EN_US[key] ?? key;
  if (locale.toLowerCase().startsWith("en")) return value;
  return value;
}

function formatTemplate(template: string, vars: Record<string, string>): string {
  return template
    .replace(/\{(\w+)\}/g, (_, name: string) => vars[name] ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

function toOKLCH(color: Color): [number, number, number] {
  const rgb = color.toFormat("rgb");
  let red = rgb.getChannelValue("red") / 255;
  let green = rgb.getChannelValue("green") / 255;
  let blue = rgb.getChannelValue("blue") / 255;
  [red, green, blue] = linSRGB(red, green, blue);
  const [x, y, z] = multiplyMatrix(
    [
      506752 / 1228815, 87881 / 245763, 12673 / 70218, 87098 / 409605, 175762 / 245763, 12673 / 175545, 7918 / 409605,
      87881 / 737289, 1001167 / 1053270,
    ],
    red,
    green,
    blue,
  );
  const [l, a, b] = xyzToOKLab(x, y, z);
  const hue = (Math.atan2(b, a) * 180) / Math.PI;
  return [l, Math.sqrt(a ** 2 + b ** 2), hue >= 0 ? hue : hue + 360];
}

function linSRGB(r: number, g: number, b: number): [number, number, number] {
  return [linSRGBComponent(r), linSRGBComponent(g), linSRGBComponent(b)];
}

function linSRGBComponent(val: number) {
  const sign = val < 0 ? -1 : 1;
  const abs = Math.abs(val);
  if (abs <= 0.04045) return val / 12.92;
  return sign * ((abs + 0.055) / 1.055) ** 2.4;
}

function xyzToOKLab(x: number, y: number, z: number): [number, number, number] {
  const [a, b, c] = multiplyMatrix(
    [
      0.819022437996703, 0.3619062600528904, -0.1288737815209879, 0.0329836539323885, 0.9292868615863434,
      0.0361446663506424, 0.0481771893596242, 0.2642395317527308, 0.6335478284694309,
    ],
    x,
    y,
    z,
  );
  return multiplyMatrix(
    [
      0.210454268309314, 0.7936177747023054, -0.0040720430116193, 1.9779985324311684, -2.4285922420485799,
      0.450593709617411, 0.0259040424655478, 0.7827717124575296, -0.8086757549230774,
    ],
    Math.cbrt(a),
    Math.cbrt(b),
    Math.cbrt(c),
  );
}

function multiplyMatrix(m: number[], x: number, y: number, z: number): [number, number, number] {
  return [
    m[0]! * x + m[1]! * y + m[2]! * z,
    m[3]! * x + m[4]! * y + m[5]! * z,
    m[6]! * x + m[7]! * y + m[8]! * z,
  ];
}

export function getOklchHueName(color: Color, locale: string): [string, number] {
  let [l, c, h] = toOKLCH(color);
  if (c < GRAY_THRESHOLD) return [message("gray", locale), l];
  for (let i = 0; i < OKLCH_HUES.length; i += 1) {
    const [hue, rawName] = OKLCH_HUES[i]!;
    const [nextHue, nextHueName] = OKLCH_HUES[i + 1] ?? [360, "pink"];
    if (h >= hue && h < nextHue) {
      let hueName = rawName;
      if (hueName === "orange") {
        if (l < ORANGE_LIGHTNESS_THRESHOLD) hueName = "brown";
        else l = l - ORANGE_LIGHTNESS_THRESHOLD + MAX_DARK_LIGHTNESS;
      }
      if (h > hue + (nextHue - hue) / 2 && hueName !== nextHueName) {
        hueName = `${hueName} ${nextHueName}`;
      }
      return [message(hueName, locale).toLocaleLowerCase(locale), l];
    }
  }
  return [message("pink", locale), l];
}

export function colorChannelName(channel: ColorChannel, locale: string): string {
  return message(channel, locale);
}

export function colorHueName(color: Color, locale: string): string {
  return getOklchHueName(color, locale)[0];
}

export function colorName(color: Color, locale: string): string {
  let [l, c] = toOKLCH(color);
  if (l > 0.999) return message("white", locale);
  if (l < 0.001) return message("black", locale);

  let hue: string;
  [hue, l] = getOklchHueName(color, locale);

  let lightness = "";
  let chroma = "";
  if (c <= 0.1 && c >= GRAY_THRESHOLD) chroma = l >= 0.7 ? "pale" : "grayish";
  else if (c >= 0.15) chroma = "vibrant";

  if (l < 0.3) lightness = "very dark";
  else if (l < MAX_DARK_LIGHTNESS) lightness = "dark";
  else if (l < 0.7) lightness = "";
  else if (l < 0.85) lightness = "light";
  else lightness = "very light";

  const alpha = color.getChannelValue("alpha");
  let transparency = "";
  if (alpha < 1) {
    const percent = new Intl.NumberFormat(locale, { style: "percent" }).format(1 - alpha);
    transparency = formatTemplate(message("transparency", locale), { percent });
  }

  return formatTemplate(message("colorName", locale), {
    lightness: lightness ? message(lightness, locale) : "",
    chroma: chroma ? message(chroma, locale) : "",
    hue,
    transparency,
  });
}
