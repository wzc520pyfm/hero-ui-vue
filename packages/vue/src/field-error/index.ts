import { FieldError as FieldErrorRoot } from "./FieldError";

export const FieldError = Object.assign(FieldErrorRoot, {
  Root: FieldErrorRoot,
});

export { FieldErrorRoot };
export type { ValidationResult } from "./FieldError";
