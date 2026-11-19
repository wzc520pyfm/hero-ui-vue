<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, FieldError, Label, TimeField, parseTime } from "@hero-ui-vue/vue";
import type { Time } from "@hero-ui-vue/vue";

const value = ref<Time | null>(null);
const minTime = parseTime("09:00");
const maxTime = parseTime("17:00");
const isInvalid = computed(() => value.value != null && (value.value.compare(minTime) < 0 || value.value.compare(maxTime) > 0));

function onChange(next: Time | null) {
  value.value = next;
}
</script>
<template>
  <div class="flex flex-col gap-4">
    <TimeField is-required class="w-[256px]" :is-invalid="isInvalid" :max-value="maxTime" :min-value="minTime" name="time" :value="value" @change="onChange">
      <Label>时间</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <FieldError v-if="isInvalid">时间须在上午 9:00 至下午 5:00 之间</FieldError>
      <Description v-else>输入上午 9:00 至下午 5:00 之间的时间</Description>
    </TimeField>
  </div>
</template>
