import { RadioContent, RadioControl, RadioIndicator, RadioRoot } from "./Radio";

export const Radio = Object.assign(RadioRoot, {
  Root: RadioRoot,
  Content: RadioContent,
  Control: RadioControl,
  Indicator: RadioIndicator,
});

export { RadioContent, RadioControl, RadioIndicator, RadioRoot };
export type { RadioFieldRenderProps } from "./context";
export { radioVariants } from "@heroui/styles";
export type { RadioVariants } from "@heroui/styles";
