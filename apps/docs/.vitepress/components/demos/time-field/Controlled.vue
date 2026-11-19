<script setup lang="ts">
import { ref } from "vue";
import { Button, Description, Label, TimeField, Time, getLocalTimeZone, now } from "@hero-ui-vue/vue";
import type { TimeValue } from "@hero-ui-vue/vue";

const value = ref<TimeValue | null>(null);

function setNow() {
  const currentTime = now(getLocalTimeZone());
  value.value = new Time(currentTime.hour, currentTime.minute, currentTime.second);
}

function clear() {
  value.value = null;
}
</script>
<template>
  <div class="flex flex-col gap-4">
    <TimeField class="w-[256px]" name="time" :value="value" @change="(next) => (value = next)">
      <Label>Time</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <Description>Current value: {{ value ? value.toString() : "(empty)" }}</Description>
    </TimeField>
    <div class="flex gap-2">
      <Button variant="tertiary" @press="setNow">Set now</Button>
      <Button variant="tertiary" @press="clear">Clear</Button>
    </div>
  </div>
</template>
