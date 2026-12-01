import {
  FieldsetActions,
  FieldsetGroup,
  FieldsetLegend,
  FieldsetRoot,
} from "./Fieldset";

export const Fieldset = Object.assign(FieldsetRoot, {
  Root: FieldsetRoot,
  Legend: FieldsetLegend,
  Group: FieldsetGroup,
  Actions: FieldsetActions,
});

export {
  FieldsetActions,
  FieldsetGroup as FieldGroup,
  FieldsetGroup,
  FieldsetLegend,
  FieldsetRoot,
};
export { fieldsetVariants } from "@heroui/styles";
export type { FieldsetVariants } from "@heroui/styles";
