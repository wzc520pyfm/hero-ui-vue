import type { ComputedRef, CSSProperties, InjectionKey, Ref } from "vue";
import type { sliderVariants } from "@heroui/styles";

export type SliderOrientation = "horizontal" | "vertical";
export type SliderValue = number | number[];

export type SliderState = {
  values: number[];
  minValue: number;
  maxValue: number;
  step: number;
  orientation: SliderOrientation;
  isDisabled: boolean;
  direction: "ltr" | "rtl";
  getThumbPercent: (index: number) => number;
  getValuePercent: (value: number) => number;
  getThumbMinValue: (index: number) => number;
  getThumbMaxValue: (index: number) => number;
  getThumbValueLabel: (index: number) => string;
  getFormattedValue: (value: number) => string;
};

export type SliderRenderProps = {
  state: SliderState;
  values: number[];
  getThumbValueLabel: (index: number) => string;
  orientation: SliderOrientation;
  isDisabled: boolean;
};

export interface SliderContext {
  slots: ComputedRef<ReturnType<typeof sliderVariants>>;
  state: ComputedRef<SliderState>;
  render: ComputedRef<SliderRenderProps>;
  isDisabled: ComputedRef<boolean>;
  isDragging: Ref<boolean>;
  draggingIndex: Ref<number | null>;
  setThumbValue: (index: number, value: number, end?: boolean) => void;
  startDrag: (index: number, event: PointerEvent) => void;
  trackEl: Ref<HTMLElement | null>;
}

export type IndicatorStyle = { style: CSSProperties } & Record<string, string | undefined>;

export const sliderContextKey: InjectionKey<SliderContext> = Symbol("hero-ui-vue-slider");
