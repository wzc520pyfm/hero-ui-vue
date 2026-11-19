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
      <Label>时间</Label>
      <TimeField.Group><TimeField.Input v-slot="{ segment }">
          <TimeField.Segment :segment="segment" />
        </TimeField.Input></TimeField.Group>
      <Description>当前值：{{ value ? value.toString() : "（空）" }}</Description>
    </TimeField>
    <div class="flex gap-2">
      <Button variant="tertiary" @press="setNow">设为当前时间</Button>
      <Button variant="tertiary" @press="clear">清空</Button>
    </div>
  </div>
</template>
