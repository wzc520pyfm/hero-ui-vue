import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { inputOTPVariants } from "@heroui/styles";

export interface InputOTPSlotState {
  char: string;
  isActive: boolean;
  hasFakeCaret: boolean;
}

export interface InputOTPContext {
  slots: ComputedRef<ReturnType<typeof inputOTPVariants>>;
  isDisabled: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  value: ComputedRef<string>;
  maxLength: ComputedRef<number>;
  activeIndex: Ref<number>;
  focused: Ref<boolean>;
  slotState: (index: number) => InputOTPSlotState;
  focus: (index?: number) => void;
}

export const inputOTPContextKey: InjectionKey<InputOTPContext> = Symbol(
  "hero-ui-vue-input-otp",
);
