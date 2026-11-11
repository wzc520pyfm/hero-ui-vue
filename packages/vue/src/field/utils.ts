import { computed, ref, useId, type ComputedRef, type Ref } from "vue";
import type { FieldContext, LabelElement, ValidationBehavior, ValidationResult } from "./types";

export function toErrorList(value: string | string[] | undefined | null): string[] {
  if (value == null) return [];
  if (Array.isArray(value)) return value.filter(Boolean);
  return value ? [value] : [];
}

export function joinIds(...groups: Array<string | undefined | null | Set<string> | string[]>): string | undefined {
  const ids: string[] = [];
  for (const group of groups) {
    if (!group) continue;
    if (typeof group === "string") {
      ids.push(...group.split(" ").filter(Boolean));
      continue;
    }
    if (group instanceof Set) ids.push(...group);
    else ids.push(...group);
  }
  const unique = [...new Set(ids.filter(Boolean))];
  return unique.length ? unique.join(" ") : undefined;
}

export function createFieldContext(options: {
  id?: string;
  name: ComputedRef<string | undefined>;
  isDisabled: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  isReadOnly: ComputedRef<boolean>;
  isInvalidProp: ComputedRef<boolean | undefined>;
  validationBehavior: ComputedRef<ValidationBehavior>;
  serverErrors: ComputedRef<string[]>;
  labelAs?: ComputedRef<LabelElement> | LabelElement;
  onClearServerError?: () => void;
}): {
  field: FieldContext;
  nativeValidity: Ref<ValidityState | null>;
  customErrors: Ref<string[]>;
  validation: ComputedRef<ValidationResult>;
} {
  const autoId = useId();
  const id = options.id || autoId;
  const inputId = `${id}-input`;
  const descriptionIds = ref(new Set<string>());
  const errorIds = ref(new Set<string>());
  const labelId = ref<string | undefined>();
  const nativeValidity = ref<ValidityState | null>(null);
  const customErrors = ref<string[]>([]);
  const inputElement = ref<HTMLInputElement | HTMLTextAreaElement | null>(null);

  const validationErrors = computed(() => {
    const custom = customErrors.value;
    if (custom.length) return custom;
    return options.serverErrors.value;
  });

  const isInvalid = computed(() => {
    if (options.isInvalidProp.value !== undefined) return options.isInvalidProp.value;
    if (validationErrors.value.length > 0) return true;
    const details = nativeValidity.value;
    if (details && !details.valid) return true;
    return false;
  });

  const describedBy = computed(() =>
    joinIds(descriptionIds.value, isInvalid.value ? errorIds.value : undefined),
  );
  const labelledBy = computed(() => labelId.value);

  const labelAs = computed(() => {
    const value = options.labelAs;
    if (!value) return "label" as const;
    if (typeof value === "object" && "value" in value) return value.value;
    return value;
  });

  function register(store: Ref<Set<string>>, idValue: string) {
    store.value = new Set(store.value).add(idValue);
    return () => {
      const next = new Set(store.value);
      next.delete(idValue);
      store.value = next;
    };
  }

  const field: FieldContext = {
    id,
    inputId,
    name: options.name,
    isDisabled: options.isDisabled,
    isInvalid,
    isRequired: options.isRequired,
    isReadOnly: options.isReadOnly,
    validationErrors,
    validationDetails: computed(() => nativeValidity.value),
    validationBehavior: options.validationBehavior,
    describedBy,
    labelledBy,
    labelAs,
    registerDescription: (descId) => register(descriptionIds, descId),
    registerError: (errorId) => register(errorIds, errorId),
    registerLabel: (idValue) => {
      labelId.value = idValue;
      return () => {
        if (labelId.value === idValue) labelId.value = undefined;
      };
    },
    clearServerError: () => options.onClearServerError?.(),
    setNativeValidity: (state) => {
      nativeValidity.value = state;
    },
    setCustomErrors: (errors) => {
      customErrors.value = errors;
    },
    registerInputElement: (el) => {
      inputElement.value = el;
    },
    focusInput: () => {
      inputElement.value?.focus();
    },
  };

  const validation = computed<ValidationResult>(() => ({
    isInvalid: isInvalid.value,
    validationErrors: validationErrors.value,
    validationDetails: nativeValidity.value,
  }));

  return { field, nativeValidity, customErrors, validation };
}

export function defaultLocale(): string {
  if (typeof Intl !== "undefined") {
    try {
      return Intl.NumberFormat().resolvedOptions().locale;
    } catch {
      // ignore
    }
  }
  if (typeof navigator !== "undefined" && navigator.language) return navigator.language;
  return "en-US";
}
