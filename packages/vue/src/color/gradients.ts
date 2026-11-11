import type { Color, ColorChannel, ColorSpace } from "./types";
import { parseColor } from "./Color";

const hueStops = (color: Color) =>
  [0, 60, 120, 180, 240, 300, 360]
    .map((hue) => color.withChannelValue("hue", hue).toString("css"))
    .join(", ");

const hslChannels: Record<string, (color: Color) => string> = {
  hue: hueStops,
  saturation: (color) => `${color.withChannelValue("saturation", 0)}, transparent`,
  lightness: () => "black, transparent, white",
};

const hsbChannels: Record<string, (color: Color) => string> = {
  hue: hueStops,
  saturation: (color) => `${color.withChannelValue("saturation", 0)}, transparent`,
  brightness: () => "black, transparent",
};

export function snapValueToStep(value: number, min: number, max: number, step: number): number {
  if (step <= 0) return Math.min(max, Math.max(min, value));
  const steps = Math.round((value - min) / step);
  const snapped = min + steps * step;
  const precision = step < 1 ? Math.ceil(-Math.log10(step)) + 1 : 0;
  const rounded = precision > 0 ? Number(snapped.toFixed(precision)) : snapped;
  return Math.min(max, Math.max(min, rounded));
}

export function inferColorSpace(
  colorSpace: ColorSpace | undefined,
  xChannel: ColorChannel,
  yChannel: ColorChannel,
  value: Color,
): ColorSpace {
  if (colorSpace) return colorSpace;
  const channels = [xChannel, yChannel];
  if (channels.includes("brightness")) return "hsb";
  if (channels.includes("lightness")) return "hsl";
  if (channels.some((channel) => channel === "red" || channel === "green" || channel === "blue")) {
    return "rgb";
  }
  const current = value.getColorSpace();
  return current === "rgb" ? "hsl" : current;
}

export function getColorAreaBackground(
  color: Color,
  xChannel: ColorChannel,
  yChannel: ColorChannel,
  direction: "ltr" | "rtl" = "ltr",
): { background: string; backgroundBlendMode?: string } {
  const end = direction === "rtl" ? "left" : "right";
  const zChannel = color.getColorSpaceAxes({ xChannel, yChannel }).zChannel;
  const zValue = color.getChannelValue(zChannel);

  switch (color.getColorSpace()) {
    case "rgb": {
      const rgb = parseColor("rgb(0, 0, 0)");
      return {
        background: [
          `linear-gradient(to ${end}, ${rgb.withChannelValue(xChannel, 0)}, ${rgb.withChannelValue(xChannel, 255)})`,
          `linear-gradient(to top, ${rgb.withChannelValue(yChannel, 0)}, ${rgb.withChannelValue(yChannel, 255)})`,
          rgb.withChannelValue(zChannel, zValue).toString("css"),
        ].join(","),
        backgroundBlendMode: "screen",
      };
    }
    case "hsl": {
      const value = parseColor("hsl(0, 100%, 50%)").withChannelValue(zChannel, zValue);
      const bg = color
        .getColorChannels()
        .filter((channel) => channel !== zChannel)
        .map(
          (channel) =>
            `linear-gradient(to ${channel === xChannel ? end : "top"}, ${hslChannels[channel]!(value)})`,
        )
        .reverse();
      if (zChannel === "hue") bg.push(value.toString("css"));
      return { background: bg.join(", ") };
    }
    case "hsb": {
      const value = parseColor("hsb(0, 100%, 100%)").withChannelValue(zChannel, zValue);
      const bg = color
        .getColorChannels()
        .filter((channel) => channel !== zChannel)
        .map(
          (channel) =>
            `linear-gradient(to ${channel === xChannel ? end : "top"}, ${hsbChannels[channel]!(value)})`,
        )
        .reverse();
      if (zChannel === "hue") bg.push(value.toString("css"));
      return { background: bg.join(", ") };
    }
  }
}

export function getColorSliderDisplayColor(color: Color, channel: ColorChannel): Color {
  switch (channel) {
    case "hue":
      return parseColor(`hsl(${color.getChannelValue("hue")}, 100%, 50%)`);
    case "lightness":
    case "brightness":
    case "saturation":
    case "red":
    case "green":
    case "blue":
      return color.withChannelValue("alpha", 1);
    case "alpha":
      return color;
    default:
      throw new Error("Unknown color channel: " + channel);
  }
}

export function getColorSliderTrackBackground(
  color: Color,
  channel: ColorChannel,
  orientation: "horizontal" | "vertical" = "horizontal",
  direction: "ltr" | "rtl" = "ltr",
): string {
  const display = getColorSliderDisplayColor(color, channel);
  const range = display.getChannelRange(channel);
  let to: string;
  if (orientation === "vertical") to = "top";
  else to = direction === "ltr" ? "right" : "left";

  switch (channel) {
    case "hue": {
      const stops = [0, 60, 120, 180, 240, 300, 360]
        .map((hue) => display.withChannelValue("hue", hue).toString("css"))
        .join(", ");
      return `linear-gradient(to ${to}, ${stops})`;
    }
    case "lightness": {
      const start = display.withChannelValue(channel, range.minValue).toString("css");
      const middle = display
        .withChannelValue(channel, (range.maxValue - range.minValue) / 2)
        .toString("css");
      const end = display.withChannelValue(channel, range.maxValue).toString("css");
      return `linear-gradient(to ${to}, ${start}, ${middle}, ${end})`;
    }
    default: {
      const start = display.withChannelValue(channel, range.minValue).toString("css");
      const end = display.withChannelValue(channel, range.maxValue).toString("css");
      return `linear-gradient(to ${to}, ${start}, ${end})`;
    }
  }
}
