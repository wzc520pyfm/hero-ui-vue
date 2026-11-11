import type { ComputedRef, InjectionKey, Ref } from "vue";
import type { disclosureVariants } from "@heroui/styles";
import type { DisclosureKey } from "./expanded-keys";

export type DisclosureSlots = ReturnType<typeof disclosureVariants>;

export type DisclosureContext = {
  slots: ComputedRef<DisclosureSlots>;
  isExpanded: Ref<boolean>;
  isDisabled: ComputedRef<boolean>;
  toggle: (next?: boolean) => void;
  triggerId: ComputedRef<string>;
  panelId: ComputedRef<string>;
};

export type DisclosureGroupContext = {
  expandedKeys: ComputedRef<Set<DisclosureKey>>;
  isDisabled: ComputedRef<boolean>;
  allowsMultipleExpanded: ComputedRef<boolean>;
  toggle: (key: DisclosureKey, next?: boolean) => void;
  register: (key: DisclosureKey, options?: { defaultExpanded?: boolean }) => void;
};

/** Provided by Disclosure.Heading so a nested Button acts as the official `slot="trigger"`. */
export type DisclosureHeadingContext = {
  active: true;
};

export const disclosureContextKey: InjectionKey<DisclosureContext> = Symbol(
  "hero-ui-vue-disclosure",
);
export const disclosureGroupContextKey: InjectionKey<DisclosureGroupContext> = Symbol(
  "hero-ui-vue-disclosure-group",
);
export const disclosureHeadingContextKey: InjectionKey<DisclosureHeadingContext> = Symbol(
  "hero-ui-vue-disclosure-heading",
);
