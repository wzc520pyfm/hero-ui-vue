import { InputOTPGroup, InputOTPRoot, InputOTPSeparator, InputOTPSlot } from "./InputOTP";

export const InputOTP = Object.assign(InputOTPRoot, {
  Root: InputOTPRoot,
  Group: InputOTPGroup,
  Slot: InputOTPSlot,
  Separator: InputOTPSeparator,
});

export { InputOTPGroup, InputOTPRoot, InputOTPSeparator, InputOTPSlot };
export { REGEXP_ONLY_CHARS, REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from "./constants";
export type { InputOTPVariant } from "./InputOTP";
export { inputOTPVariants } from "@heroui/styles";
export type { InputOTPVariants } from "@heroui/styles";
