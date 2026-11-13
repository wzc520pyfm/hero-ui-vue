import { CheckboxContent, CheckboxControl, CheckboxIndicator, CheckboxRoot } from "./Checkbox";

export const Checkbox = Object.assign(CheckboxRoot, {
  Root: CheckboxRoot,
  Content: CheckboxContent,
  Control: CheckboxControl,
  Indicator: CheckboxIndicator,
});

export { CheckboxContent, CheckboxControl, CheckboxIndicator, CheckboxRoot };
export type { CheckboxFieldRenderProps, CheckboxVariant } from "./context";
export { checkboxVariants } from "@heroui/styles";
export type { CheckboxVariants } from "@heroui/styles";
