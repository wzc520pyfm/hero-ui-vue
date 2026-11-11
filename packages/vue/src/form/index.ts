import { Form as FormRoot } from "./Form";

export const Form = Object.assign(FormRoot, {
  Root: FormRoot,
});

export { FormRoot };
export type { ValidationBehavior, ValidationErrors } from "./Form";
