import { describe, expect, it } from "vitest";
import {
  colorsEqual,
  getColorChannels,
  getColorLuminance,
  parseColor,
} from "./Color";

describe("parseColor", () => {
  it("parses hex, rgb, hsl, and hsb strings", () => {
    expect(parseColor("#ff0000").toString("hex")).toBe("#ff0000");
    expect(parseColor("#f00").toString("hex")).toBe("#ff0000");
    expect(parseColor("rgb(0, 255, 0)").toString("hex")).toBe("#00ff00");
    expect(parseColor("hsl(240, 100%, 50%)").toString("hex")).toBe("#0000ff");
    expect(parseColor("hsb(120, 100%, 100%)").toString("hex")).toBe("#00ff00");
  });

  it("throws on invalid values", () => {
    expect(() => parseColor("not-a-color")).toThrow(/Invalid color value/);
  });

  it("supports channel get/set and format conversion", () => {
    const red = parseColor("#ff0000");
    expect(red.getChannelValue("red")).toBe(255);
    expect(red.getChannelValue("hue")).toBe(0);
    expect(red.withChannelValue("green", 128).getChannelValue("green")).toBe(128);
    expect(red.toFormat("hsl").getColorSpace()).toBe("hsl");
    expect(red.toString("css")).toMatch(/^rgba\(255, 0, 0, 1\)$/);
    expect(red.getChannelRange("red")).toEqual({
      minValue: 0,
      maxValue: 255,
      step: 1,
      pageSize: 17,
    });
  });

  it("compares colors across spaces and reports luminance", () => {
    expect(colorsEqual("#ff0000", "hsl(0, 100%, 50%)")).toBe(true);
    expect(colorsEqual("#ff0000", "#00ff00")).toBe(false);
    expect(getColorLuminance("#ffffff")).toBeGreaterThan(0.5);
    expect(getColorLuminance("#000000")).toBeLessThan(0.5);
    expect(getColorChannels("hsb")).toEqual(["hue", "saturation", "brightness"]);
  });

  it("emits lowercase hex like official Hero UI examples and names colors", () => {
    const red = parseColor("#3B82F6");
    expect(red.toString("hex")).toBe("#3b82f6");
    expect(red.toString("hexa")).toBe("#3b82f6ff");
    expect(parseColor("#ffffff").getColorName("en-US")).toBe("white");
    expect(parseColor("#000000").getColorName("en-US")).toBe("black");
    expect(parseColor("#ff0000").getColorName("en-US")).toMatch(/red/);
    expect(parseColor("#ff0000").getHueName("en-US")).toBe("red");
    expect(parseColor("#ff0000").getChannelName("hue", "en-US")).toBe("Hue");
    expect(parseColor("#ff0000").getChannelName("red", "en-US")).toBe("Red");
    const faded = parseColor("rgba(0, 0, 255, 0.5)");
    expect(faded.getColorName("en-US")).toMatch(/transparent/);
  });
});
