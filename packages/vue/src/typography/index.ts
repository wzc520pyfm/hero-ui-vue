import {
  TypographyCode,
  TypographyHeading,
  TypographyParagraph,
  TypographyProse,
  TypographyRoot,
} from "./Typography";

export const Typography = Object.assign(TypographyRoot, {
  Heading: TypographyHeading,
  Paragraph: TypographyParagraph,
  Code: TypographyCode,
  Prose: TypographyProse,
});

export {
  TypographyCode,
  TypographyHeading,
  TypographyParagraph,
  TypographyProse,
  TypographyRoot,
};
export type {
  TypographyAlign,
  TypographyColor,
  TypographyType,
  TypographyWeight,
} from "./Typography";
export { typographyVariants } from "@heroui/styles";
export type { TypographyVariants } from "@heroui/styles";
