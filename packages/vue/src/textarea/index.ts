import { TextArea as TextAreaRoot } from "./TextArea";

export const TextArea = Object.assign(TextAreaRoot, {
  Root: TextAreaRoot,
});

export { TextAreaRoot };
export type { TextAreaVariant } from "./TextArea";
export { textAreaVariants } from "@heroui/styles";
export type { TextAreaVariants } from "@heroui/styles";
