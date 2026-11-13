import { TextField as TextFieldRoot } from "./TextField";

export const TextField = Object.assign(TextFieldRoot, {
  Root: TextFieldRoot,
});

export { TextFieldRoot };
export { textFieldContextKey } from "./context";
export type { TextFieldVariant } from "./context";
export type { TextFieldSlotState } from "./TextField";
export { textFieldVariants } from "@heroui/styles";
export type { TextFieldVariants } from "@heroui/styles";
