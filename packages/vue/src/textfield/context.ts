import type { ComputedRef, InjectionKey } from "vue";

export type TextFieldVariant = "primary" | "secondary";

export interface TextFieldContext {
  variant: ComputedRef<TextFieldVariant | undefined>;
  value: ComputedRef<string>;
  setValue: (value: string) => void;
  autoFocus: ComputedRef<boolean>;
  name: ComputedRef<string | undefined>;
}

export const textFieldContextKey: InjectionKey<TextFieldContext> = Symbol(
  "hero-ui-vue-text-field",
);
