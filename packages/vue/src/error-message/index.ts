import { ErrorMessage as ErrorMessageRoot } from "./ErrorMessage";

export const ErrorMessage = Object.assign(ErrorMessageRoot, {
  Root: ErrorMessageRoot,
});

export { ErrorMessageRoot };
export { errorMessageVariants } from "@heroui/styles";
export type { ErrorMessageVariants } from "@heroui/styles";
