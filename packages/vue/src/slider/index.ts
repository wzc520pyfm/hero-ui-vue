import {
  SliderFill,
  SliderMark,
  SliderMarks,
  SliderOutput,
  SliderRoot,
  SliderSteps,
  SliderThumb,
  SliderTrack,
} from "./Slider";

export const Slider = Object.assign(SliderRoot, {
  Output: SliderOutput,
  Track: SliderTrack,
  Fill: SliderFill,
  Thumb: SliderThumb,
  Steps: SliderSteps,
  Marks: SliderMarks,
  Mark: SliderMark,
});

export {
  SliderFill,
  SliderMark,
  SliderMarks,
  SliderOutput,
  SliderRoot,
  SliderSteps,
  SliderThumb,
  SliderTrack,
};
export type { SliderOrientation, SliderRenderProps, SliderValue } from "./Slider";
export { sliderVariants } from "@heroui/styles";
export type { SliderVariants } from "@heroui/styles";
