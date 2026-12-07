<script setup lang="ts">
import { computed, ref } from "vue";
import { Calendar, Description } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const value = ref<DateValue[]>([]);
const description = computed(() =>
  value.value.length ? `已选择 ${value.value.length} 个日期` : "可选择多个日期",
);
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <Calendar v-model="value" aria-label="活动日期" selection-mode="multiple">
      <Calendar.Header>
        <Calendar.Heading />
        <Calendar.NavButton slot="previous" />
        <Calendar.NavButton slot="next" />
      </Calendar.Header>
      <Calendar.Grid>
        <Calendar.GridHeader v-slot="{ day }">
          <Calendar.HeaderCell>{{ day }}</Calendar.HeaderCell>
        </Calendar.GridHeader>
        <Calendar.GridBody v-slot="{ date }">
          <Calendar.Cell :date="date" />
        </Calendar.GridBody>
      </Calendar.Grid>
    </Calendar>
    <Description class="text-center">{{ description }}</Description>
  </div>
</template>
