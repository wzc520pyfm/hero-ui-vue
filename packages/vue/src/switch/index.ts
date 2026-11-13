import { SwitchContent, SwitchControl, SwitchIcon, SwitchRoot, SwitchThumb } from "./Switch";

export const Switch = Object.assign(SwitchRoot, {
  Root: SwitchRoot,
  Content: SwitchContent,
  Control: SwitchControl,
  Thumb: SwitchThumb,
  Icon: SwitchIcon,
});

export { SwitchContent, SwitchControl, SwitchIcon, SwitchRoot, SwitchThumb };
export type { SwitchFieldRenderProps, SwitchSize } from "./context";
export { switchVariants } from "@heroui/styles";
export type { SwitchVariants } from "@heroui/styles";
