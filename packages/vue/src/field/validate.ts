import type { ValidateResult } from "./types";
import { toErrorList } from "./utils";

export function runValidate<T>(
  validate: ((value: T) => ValidateResult) | undefined,
  value: T,
): string[] {
  if (!validate) return [];
  const result = validate(value);
  if (result === true || result == null) return [];
  return toErrorList(result);
}
