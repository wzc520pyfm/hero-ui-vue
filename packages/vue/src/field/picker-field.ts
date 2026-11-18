import { computed, getCurrentInstance, onBeforeUnmount, provide, watch, type ComputedRef } from "vue";
import { fieldContextKey, useOptionalForm } from "./context";
import { createFieldContext, toErrorList } from "./utils";

const REQUIRED_MESSAGE = "Please fill out this field.";

function propWasPassed(key: string): boolean {
  const raw = getCurrentInstance()?.vnode.props ?? {};
  const kebab = key.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
  return key in raw || kebab in raw;
}

/**
 * Field context for Select / Autocomplete so Label, Description, and FieldError
 * follow the same rules as TextField. `isInvalid` stays uncontrolled unless the
 * caller actually passed it — Vue's boolean cast would otherwise hide
 * required-field errors.
 */
export function usePickerField(options: {
  name: ComputedRef<string | undefined>;
  isDisabled: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean | undefined>;
  isEmpty: ComputedRef<boolean>;
  getValue: () => unknown;
  focus: () => void;
}) {
  const form = useOptionalForm();
  const invalidControlled = propWasPassed("isInvalid");
  const validationBehavior = computed(() => form?.validationBehavior.value ?? "native");
  const serverErrors = computed(() => {
    const name = options.name.value;
    if (!name || !form || form.isServerErrorCleared(name)) return [];
    return toErrorList(form.validationErrors.value[name]);
  });
  const isInvalidProp = computed(() => (invalidControlled ? options.isInvalid.value : undefined));

  const { field, validation } = createFieldContext({
    name: options.name,
    isDisabled: options.isDisabled,
    isRequired: options.isRequired,
    isReadOnly: computed(() => false),
    isInvalidProp,
    validationBehavior,
    serverErrors,
    onClearServerError: () => {
      const name = options.name.value;
      if (name) form?.clearServerError(name);
    },
  });
  provide(fieldContextKey, field);

  function validate() {
    if (!invalidControlled && options.isRequired.value && options.isEmpty.value) {
      field.setCustomErrors([REQUIRED_MESSAGE]);
    } else if (!options.isEmpty.value) {
      field.setCustomErrors([]);
    }
    return field.validationErrors.value;
  }

  function clearErrors() {
    field.clearServerError();
    if (!invalidControlled) field.setCustomErrors([]);
  }

  const name = options.name.value;
  if (name) {
    const unregister = form?.registerField(name, {
      focus: options.focus,
      validate,
      getValue: options.getValue,
    });
    onBeforeUnmount(() => unregister?.());
  }

  watch(options.isEmpty, (empty) => {
    if (!empty) clearErrors();
  });

  return { field, validation, clearErrors };
}
