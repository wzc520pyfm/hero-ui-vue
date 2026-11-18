import type { ComputedRef, InjectionKey } from "vue";

export type TextFieldVariant = "primary" | "secondary";

export interface TextFieldContext {
  variant: ComputedRef<TextFieldVariant | undefined>;
  value: ComputedRef<string>;
  setValue: (value: string) => void;
  autoFocus: ComputedRef<boolean>;
  name: ComputedRef<string | undefined>;
  /** Forwarded onto Input when the input does not set its own type. */
  type: ComputedRef<string | undefined>;
  minLength: ComputedRef<number | string | undefined>;
  maxLength: ComputedRef<number | string | undefined>;
  pattern: ComputedRef<string | undefined>;
}

export const textFieldContextKey: InjectionKey<TextFieldContext> = Symbol(
  "hero-ui-vue-text-field",
);
