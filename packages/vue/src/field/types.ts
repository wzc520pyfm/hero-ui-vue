import type { ComputedRef, Ref } from "vue";

export type ValidationBehavior = "native" | "aria";

/** Official RAC-style validation errors keyed by field name. */
export type ValidationErrors = Record<string, string | string[]>;

export type ValidateResult = string | string[] | true | null | undefined;

export interface ValidationResult {
  isInvalid: boolean;
  validationErrors: string[];
  validationDetails: ValidityState | null;
}

export interface RegisteredField {
  focus: () => void;
  validate: () => string[];
  getValue: () => unknown;
}

export interface FormContext {
  validationBehavior: ComputedRef<ValidationBehavior>;
  validationErrors: ComputedRef<ValidationErrors>;
  isServerErrorCleared: (name: string) => boolean;
  clearServerError: (name: string) => void;
  registerField: (name: string, field: RegisteredField) => () => void;
}

export type LabelElement = "label" | "span";

export interface FieldContext {
  id: string;
  inputId: string;
  name: ComputedRef<string | undefined>;
  isDisabled: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  validationErrors: ComputedRef<string[]>;
  validationDetails: ComputedRef<ValidityState | null>;
  validationBehavior: ComputedRef<ValidationBehavior>;
  describedBy: ComputedRef<string | undefined>;
  labelledBy: ComputedRef<string | undefined>;
  labelAs: ComputedRef<LabelElement>;
  registerDescription: (id: string) => () => void;
  registerError: (id: string) => () => void;
  registerLabel: (id: string) => () => void;
  clearServerError: () => void;
  setNativeValidity: (state: ValidityState | null) => void;
  setCustomErrors: (errors: string[]) => void;
  registerInputElement: (el: HTMLInputElement | HTMLTextAreaElement | null) => void;
  focusInput: () => void;
}

export interface DisabledContext {
  isDisabled: ComputedRef<boolean>;
}
