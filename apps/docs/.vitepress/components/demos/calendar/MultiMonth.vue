<script setup lang="ts">
import { Calendar } from "@hero-ui-vue/vue";
</script>
<template>
  <Calendar
    aria-label="Trip dates"
    class="@container-normal w-full max-w-none overflow-x-auto"
    :visible-duration="{ months: 2 }"
  >
    <div class="mx-auto flex w-max gap-8">
      <div class="w-64">
        <Calendar.Header>
          <Calendar.NavButton slot="previous" />
          <Calendar.Heading class="flex-none" />
          <div class="size-6" />
        </Calendar.Header>
        <Calendar.Grid>
          <Calendar.GridHeader v-slot="{ day }">
            <Calendar.HeaderCell>{{ day }}</Calendar.HeaderCell>
          </Calendar.GridHeader>
          <Calendar.GridBody v-slot="{ date }">
            <Calendar.Cell :date="date" />
          </Calendar.GridBody>
        </Calendar.Grid>
      </div>
      <div class="w-64">
        <Calendar.Header>
          <div class="size-6" />
          <Calendar.Heading class="flex-none" :offset="{ months: 1 }" />
          <Calendar.NavButton slot="next" />
        </Calendar.Header>
        <Calendar.Grid :offset="{ months: 1 }">
          <Calendar.GridHeader v-slot="{ day }">
            <Calendar.HeaderCell>{{ day }}</Calendar.HeaderCell>
          </Calendar.GridHeader>
          <Calendar.GridBody v-slot="{ date }">
            <Calendar.Cell :date="date" />
          </Calendar.GridBody>
        </Calendar.Grid>
      </div>
    </div>
  </Calendar>
</template>
