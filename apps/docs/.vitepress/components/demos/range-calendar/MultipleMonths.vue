<script setup lang="ts">
import { RangeCalendar } from "@hero-ui-vue/vue";
</script>
<template>
  <RangeCalendar aria-label="Trip dates" class="@container-normal w-full max-w-none overflow-x-auto" :visible-duration="{ months: 2 }">
    <div class="mx-auto flex w-max gap-8">
      <div class="w-64">
        <RangeCalendar.Header>
          <RangeCalendar.NavButton slot="previous" />
          <RangeCalendar.Heading class="flex-none" />
          <div class="size-6" />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>
          <RangeCalendar.GridHeader v-slot="{ day }">
            <RangeCalendar.HeaderCell>{{ day }}</RangeCalendar.HeaderCell>
          </RangeCalendar.GridHeader>
          <RangeCalendar.GridBody v-slot="{ date }">
            <RangeCalendar.Cell :date="date" />
          </RangeCalendar.GridBody>
        </RangeCalendar.Grid>
      </div>
      <div class="w-64">
        <RangeCalendar.Header>
          <div class="size-6" />
          <RangeCalendar.Heading class="flex-none" :offset="{ months: 1 }" />
          <RangeCalendar.NavButton slot="next" />
        </RangeCalendar.Header>
        <RangeCalendar.Grid :offset="{ months: 1 }">
          <RangeCalendar.GridHeader v-slot="{ day }">
            <RangeCalendar.HeaderCell>{{ day }}</RangeCalendar.HeaderCell>
          </RangeCalendar.GridHeader>
          <RangeCalendar.GridBody v-slot="{ date }">
            <RangeCalendar.Cell :date="date" />
          </RangeCalendar.GridBody>
        </RangeCalendar.Grid>
      </div>
    </div>
  </RangeCalendar>
</template>
