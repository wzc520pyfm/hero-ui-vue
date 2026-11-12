export type ColorSpace = "rgb" | "hsl" | "hsb";

export type ColorFormat =
  | "rgb"
  | "rgba"
  | "hsl"
  | "hsla"
  | "hsb"
  | "hsba"
  | "hex"
  | "hexa";

export type ColorChannel =
  | "red"
  | "green"
  | "blue"
  | "hue"
  | "saturation"
  | "lightness"
  | "brightness"
  | "alpha";

export type ColorChannelRange = {
  minValue: number;
  maxValue: number;
  step: number;
  pageSize: number;
};

export type ColorAxes = {
  xChannel: ColorChannel;
  yChannel: ColorChannel;
  zChannel: ColorChannel;
};

/** Immutable color value, matching the official Hero UI / RAC `Color` surface used in docs. */
export interface Color {
  toFormat(format: ColorFormat): Color;
  toString(format?: ColorFormat | "css"): string;
  clone(): Color;
  getChannelRange(channel: ColorChannel): ColorChannelRange;
  formatChannelValue(channel: ColorChannel, locale?: string): string;
  getChannelValue(channel: ColorChannel): number;
  withChannelValue(channel: ColorChannel, value: number): Color;
  getColorSpace(): ColorSpace;
  getColorSpaceAxes(xyChannels: { xChannel?: ColorChannel; yChannel?: ColorChannel }): ColorAxes;
  getColorChannels(): [ColorChannel, ColorChannel, ColorChannel];
  toHexInt(): number;
  /** Localized accessible color name (official RAC Color surface). */
  getColorName(locale?: string): string;
  getChannelName(channel: ColorChannel, locale?: string): string;
  getHueName(locale?: string): string;
}

export type ColorValue = string | Color;
