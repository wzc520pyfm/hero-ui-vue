<script setup lang="ts">
import { computed } from "vue";
import type { DemoControl, DemoControlValue, DemoControlValues, DemoControls } from "../chrome/demo-controls";
import { getEnumOptions, isUnsettable } from "../chrome/demo-controls";
import { chromeCopy } from "../chrome/chrome-copy";

const props = defineProps<{
  controls: DemoControls;
  values: DemoControlValues;
  isOpen: boolean;
  isDirty: boolean;
  isZh: boolean;
  id: string;
}>();
const emit = defineEmits<{ change: [name: string, value: DemoControlValue]; reset: [] }>();
const copy = computed(() => chromeCopy(props.isZh));
const entries = computed(() => Object.entries(props.controls));
const fields = computed(() => entries.value.filter(([, control]) => control.type !== "boolean"));
const toggles = computed(() => entries.value.filter(([, control]) => control.type === "boolean"));

function optionsFor(control: DemoControl) {
  if (control.type !== "enum") return [];
  const options = getEnumOptions(control, props.values).map((option) => ({ id: option, label: option }));
  if (isUnsettable(control)) options.unshift({ id: "", label: copy.value.unset });
  return options;
}

function selected(name: string, control: DemoControl) {
  const value = props.values[name];
  if (control.type === "enum" && value === undefined) return "";
  return String(value ?? "");
}

function onEnum(name: string, raw: string) {
  emit("change", name, raw === "" ? undefined : raw);
}
</script>

<template>
  <div
    class="docs-demo-controls"
    :data-open="isOpen || undefined"
    :id="id"
    role="group"
    :aria-label="copy.controlsLabel"
    :inert="isOpen ? undefined : true"
  >
    <div class="docs-demo-controls__reset">
      <button type="button" :disabled="!isDirty" @click="emit('reset')">{{ copy.reset }}</button>
    </div>
    <label v-for="[name, control] in fields" :key="name" class="docs-demo-controls__field">
      <span>{{ name }}</span>
      <div v-if="control.type === 'enum' && optionsFor(control).length <= 3" class="docs-demo-segmented" role="radiogroup" :aria-label="name">
        <button
          v-for="option in optionsFor(control)"
          :key="option.id || 'unset'"
          type="button"
          :aria-checked="selected(name, control) === option.id"
          :data-selected="selected(name, control) === option.id ? 'true' : undefined"
          @click="onEnum(name, option.id)"
        >{{ option.label }}</button>
      </div>
      <select
        v-else-if="control.type === 'enum'"
        :aria-label="name"
        :value="selected(name, control)"
        @change="onEnum(name, ($event.target as HTMLSelectElement).value)"
      >
        <option v-for="option in optionsFor(control)" :key="option.id || 'unset'" :value="option.id">{{ option.label }}</option>
      </select>
      <input
        v-else-if="control.type === 'number' && control.min != null && control.max != null"
        type="range"
        :min="control.min"
        :max="control.max"
        :step="control.step ?? 1"
        :aria-label="name"
        :value="Number(values[name] ?? control.min)"
        @input="emit('change', name, Number(($event.target as HTMLInputElement).value))"
      />
      <input
        v-else
        :type="control.type === 'number' ? 'number' : 'text'"
        :aria-label="name"
        :value="values[name] ?? ''"
        @input="emit('change', name, ($event.target as HTMLInputElement).value)"
      />
    </label>
    <label v-for="[name] in toggles" :key="name" class="docs-demo-controls__check">
      <input
        type="checkbox"
        :checked="values[name] === true"
        @change="emit('change', name, ($event.target as HTMLInputElement).checked)"
      />
      <span>{{ name }}</span>
    </label>
  </div>
</template>
