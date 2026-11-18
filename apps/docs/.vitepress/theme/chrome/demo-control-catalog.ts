import type { DemoControls } from "./demo-controls";

/**
 * Controls registered on the same demos as the official HeroUI docs.
 * Prop names follow this Vue port (`disabled` on Input / TextArea, `isDisabled` elsewhere).
 */

const fieldVariant = { type: "enum", options: ["primary", "secondary"], default: "primary" } as const;
const sizes = { type: "enum", options: ["sm", "md", "lg"], default: "md" } as const;
const statusColor = {
  type: "enum",
  options: ["accent", "default", "success", "warning", "danger"],
  default: "accent",
} as const;
const percent = { type: "number", initial: 60, min: 0, max: 100, step: 1 } as const;
const firstDayOfWeek = {
  type: "enum",
  options: ["sun", "mon", "tue", "wed", "thu", "fri", "sat"],
} as const;
const dateGranularity = {
  type: "enum",
  options: ["day", "hour", "minute", "second"],
  default: "day",
} as const;
const channels = {
  by: "colorSpace",
  options: {
    rgb: ["red", "green", "blue"],
    hsl: ["hue", "saturation", "lightness"],
    hsb: ["hue", "saturation", "brightness"],
  },
} as const;
const channelsWithAlpha = {
  by: "colorSpace",
  options: {
    rgb: [...channels.options.rgb, "alpha"],
    hsl: [...channels.options.hsl, "alpha"],
    hsb: [...channels.options.hsb, "alpha"],
  },
} as const;
const colorSpace = (space: string) =>
  ({ type: "enum", options: ["rgb", "hsl", "hsb"], default: space }) as const;
const swatchSizes = { type: "enum", options: ["xs", "sm", "md", "lg", "xl"], default: "md" } as const;

export const demoControlCatalog: Record<string, DemoControls> = {
  "button/Basic": {
    variant: {
      type: "enum",
      options: ["primary", "secondary", "tertiary", "outline", "ghost", "danger", "danger-soft"],
      default: "primary",
    },
    size: { type: "enum", options: ["sm", "md", "lg"], default: "md" },
    isDisabled: { type: "boolean" },
    isPending: { type: "boolean" },
    fullWidth: { type: "boolean" },
  },
  "switch/Basic": {
    size: sizes,
    isDisabled: { type: "boolean" },
    isReadOnly: { type: "boolean" },
  },
  "checkbox/Basic": {
    variant: fieldVariant,
    isDisabled: { type: "boolean" },
    isIndeterminate: { type: "boolean" },
    isInvalid: { type: "boolean" },
  },
  "toggle-button/Basic": {
    variant: { type: "enum", options: ["default", "ghost"], default: "default" },
    size: sizes,
    isDisabled: { type: "boolean" },
  },
  "input/Basic": {
    variant: fieldVariant,
    disabled: { type: "boolean" },
  },
  "textarea/Basic": {
    variant: fieldVariant,
    disabled: { type: "boolean" },
  },
  "textfield/Basic": {
    variant: fieldVariant,
    isDisabled: { type: "boolean" },
    isInvalid: { type: "boolean" },
    isReadOnly: { type: "boolean" },
    isRequired: { type: "boolean" },
  },
  "progress-bar/Basic": {
    value: percent,
    color: statusColor,
    size: sizes,
    isIndeterminate: { type: "boolean" },
  },
  "progress-circle/Basic": {
    value: percent,
    color: statusColor,
    size: sizes,
    isIndeterminate: { type: "boolean" },
  },
  "meter/Basic": {
    value: percent,
    color: statusColor,
    size: sizes,
  },
  "number-field/Basic": {
    variant: fieldVariant,
    isDisabled: { type: "boolean" },
    isInvalid: { type: "boolean" },
    isReadOnly: { type: "boolean" },
  },
  "search-field/Basic": {
    variant: fieldVariant,
    isDisabled: { type: "boolean" },
    isInvalid: { type: "boolean" },
  },
  "toggle-button-group/Basic": {
    size: sizes,
    orientation: { type: "enum", options: ["horizontal", "vertical"], default: "horizontal" },
    isDetached: { type: "boolean" },
    isDisabled: { type: "boolean" },
  },
  "radio-group/Basic": {
    variant: fieldVariant,
    orientation: { type: "enum", options: ["vertical", "horizontal"], default: "vertical" },
    isDisabled: { type: "boolean" },
    isInvalid: { type: "boolean" },
  },
  "spinner/Basic": {
    color: {
      type: "enum",
      options: ["accent", "current", "success", "warning", "danger"],
      default: "accent",
    },
    size: { type: "enum", options: ["sm", "md", "lg", "xl"], default: "md" },
  },
  "calendar/Basic": {
    firstDayOfWeek,
    isDisabled: { type: "boolean" },
    isReadOnly: { type: "boolean" },
  },
  "range-calendar/Basic": {
    firstDayOfWeek: { ...firstDayOfWeek, initial: "mon" },
    isDisabled: { type: "boolean" },
    isReadOnly: { type: "boolean" },
  },
  "date-field/Basic": {
    granularity: dateGranularity,
    isDisabled: { type: "boolean" },
    isInvalid: { type: "boolean" },
    isReadOnly: { type: "boolean" },
    isRequired: { type: "boolean" },
  },
  "time-field/Basic": {
    granularity: { type: "enum", options: ["hour", "minute", "second"], default: "minute" },
    isDisabled: { type: "boolean" },
    isInvalid: { type: "boolean" },
    isReadOnly: { type: "boolean" },
    isRequired: { type: "boolean" },
  },
  "date-picker/Basic": {
    granularity: dateGranularity,
    isDisabled: { type: "boolean" },
    isInvalid: { type: "boolean" },
    isReadOnly: { type: "boolean" },
    isRequired: { type: "boolean" },
  },
  "date-range-picker/Basic": {
    isDisabled: { type: "boolean" },
    isInvalid: { type: "boolean" },
    isReadOnly: { type: "boolean" },
    isRequired: { type: "boolean" },
  },
  "color-area/Basic": {
    colorSpace: colorSpace("rgb"),
    xChannel: { type: "enum", options: channels, distinctFrom: "yChannel" },
    yChannel: { type: "enum", options: channels, distinctFrom: "xChannel" },
    isDisabled: { type: "boolean" },
    showDots: { type: "boolean" },
  },
  "color-field/Basic": {
    colorSpace: colorSpace("rgb"),
    channel: { type: "enum", options: channelsWithAlpha },
    isDisabled: { type: "boolean" },
    isInvalid: { type: "boolean" },
    isReadOnly: { type: "boolean" },
    isRequired: { type: "boolean" },
  },
  "color-slider/Basic": {
    colorSpace: colorSpace("hsl"),
    channel: { type: "enum", options: channelsWithAlpha, initial: "hue", required: true },
    isDisabled: { type: "boolean" },
  },
  "color-swatch/Basic": {
    size: swatchSizes,
    shape: { type: "enum", options: ["circle", "square"], default: "circle" },
  },
  "color-swatch-picker/Basic": {
    size: swatchSizes,
    variant: { type: "enum", options: ["circle", "square"], default: "circle" },
    layout: { type: "enum", options: ["grid", "stack"], default: "grid" },
  },
};
