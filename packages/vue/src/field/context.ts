import { computed, inject, provide, type ComputedRef, type InjectionKey } from "vue";
import type { DisabledContext, FieldContext, FormContext } from "./types";

export const formContextKey: InjectionKey<FormContext> = Symbol("hero-ui-vue-form");
export const fieldContextKey: InjectionKey<FieldContext> = Symbol("hero-ui-vue-field");
export const disabledContextKey: InjectionKey<DisabledContext> = Symbol(
  "hero-ui-vue-disabled",
);

export function useOptionalForm(): FormContext | null {
  return inject(formContextKey, null);
}

export function useOptionalField(): FieldContext | null {
  return inject(fieldContextKey, null);
}

export function useInheritedDisabled(
  isDisabled: ComputedRef<boolean | undefined>,
): ComputedRef<boolean> {
  const disabled = inject(disabledContextKey, null);
  return computed(
    () => isDisabled.value ?? disabled?.isDisabled.value ?? false,
  );
}

export function provideDisabled(isDisabled: ComputedRef<boolean>) {
  const parent = inject(disabledContextKey, null);
  const merged = computed(() => isDisabled.value || (parent?.isDisabled.value ?? false));
  provide(disabledContextKey, { isDisabled: merged });
  return merged;
}
