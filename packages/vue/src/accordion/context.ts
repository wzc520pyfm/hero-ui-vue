import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { accordionVariants } from "@heroui/styles";

export type AccordionSlots = ReturnType<typeof accordionVariants>;

export type AccordionContext = {
  slots: ComputedRef<AccordionSlots>;
  hideSeparator: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
};

export type AccordionItemContext = {
  slots: ComputedRef<AccordionSlots>;
  isExpanded: Ref<boolean>;
  isDisabled: ComputedRef<boolean>;
  toggle: (next?: boolean) => void;
  triggerId: ComputedRef<string>;
  panelId: ComputedRef<string>;
};

export const accordionContextKey: InjectionKey<AccordionContext> = Symbol("hero-ui-vue-accordion");
export const accordionItemContextKey: InjectionKey<AccordionItemContext> = Symbol(
  "hero-ui-vue-accordion-item",
);
