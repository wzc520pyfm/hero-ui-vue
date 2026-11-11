import { inject, type ComputedRef, type InjectionKey } from "vue";

export type ToolbarOrientation = "horizontal" | "vertical";

export interface ToolbarContext {
  orientation: ComputedRef<ToolbarOrientation>;
  isAttached: ComputedRef<boolean>;
}

export const toolbarContextKey: InjectionKey<ToolbarContext> = Symbol("hero-ui-vue-toolbar");

export function useOptionalToolbar() {
  return inject(toolbarContextKey, null);
}
