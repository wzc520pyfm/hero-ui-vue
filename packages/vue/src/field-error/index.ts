import { FieldError as FieldErrorRoot } from "./FieldError";

export const FieldError = Object.assign(FieldErrorRoot, {
  Root: FieldErrorRoot,
});

export { FieldErrorRoot };
export type { FieldErrorSlotProps, ValidationResult } from "./FieldError";
export { fieldErrorVariants } from "@heroui/styles";
export type { FieldErrorVariants } from "@heroui/styles";
