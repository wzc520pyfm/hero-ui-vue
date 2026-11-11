import { KbdAbbr, KbdContent, KbdRoot } from "./Kbd";

export const Kbd = Object.assign(KbdRoot, {
  Abbr: KbdAbbr,
  Content: KbdContent,
});

export { KbdAbbr, KbdContent, KbdRoot };
export type { KbdKey, KbdVariant } from "./Kbd";
