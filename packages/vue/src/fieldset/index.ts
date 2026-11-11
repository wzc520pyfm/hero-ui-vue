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

export { FieldsetActions, FieldsetGroup, FieldsetLegend, FieldsetRoot };
