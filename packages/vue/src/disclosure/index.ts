import {
  DisclosureBody,
  DisclosureContent,
  DisclosureHeading,
  DisclosureIndicator,
  DisclosureRoot,
  DisclosureTrigger,
} from "./Disclosure";

export const Disclosure = Object.assign(DisclosureRoot, {
  Heading: DisclosureHeading,
  Trigger: DisclosureTrigger,
  Content: DisclosureContent,
  Body: DisclosureBody,
  Indicator: DisclosureIndicator,
});

export {
  DisclosureBody,
  DisclosureContent,
  DisclosureHeading,
  DisclosureIndicator,
  DisclosureRoot,
  DisclosureTrigger,
};
export type { DisclosureSlotState } from "./Disclosure";
export type { DisclosureKey } from "./expanded-keys";
export { useExpandedKeys, toKeySet, toggleKey } from "./expanded-keys";
export {
  disclosureContextKey,
  disclosureGroupContextKey,
  disclosureHeadingContextKey,
} from "./context";
export type {
  DisclosureContext,
  DisclosureGroupContext,
  DisclosureHeadingContext,
} from "./context";
export { usePanelHeight } from "./use-panel-height";
export { disclosureVariants } from "@heroui/styles";
export type { DisclosureVariants } from "@heroui/styles";
