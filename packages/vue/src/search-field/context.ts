import type { ComputedRef, InjectionKey } from "vue";
import type { searchFieldVariants } from "@heroui/styles";

export interface SearchFieldContext {
  slots: ComputedRef<ReturnType<typeof searchFieldVariants>>;
  value: ComputedRef<string>;
  setValue: (value: string) => void;
  clear: () => void;
  submit: () => void;
  autoFocus: ComputedRef<boolean>;
  name: ComputedRef<string | undefined>;
  isEmpty: ComputedRef<boolean>;
}

export const searchFieldContextKey: InjectionKey<SearchFieldContext> = Symbol(
  "hero-ui-vue-search-field",
);
