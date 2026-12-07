<script setup lang="ts">
import { computed, ref } from "vue";
import { Calendar, Description } from "@hero-ui-vue/vue";
import type { DateValue } from "@hero-ui-vue/vue";

const value = ref<DateValue[]>([]);
const description = computed(() =>
  value.value.length ? `${value.value.length} date(s) selected` : "Select multiple dates",
);
</script>
<template>
  <div class="flex flex-col items-center gap-4">
    <Calendar v-model="value" aria-label="Event dates" selection-mode="multiple">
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
