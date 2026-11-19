<script setup lang="ts">
import { Calendar, DateField, DatePicker, Label } from "@hero-ui-vue/vue";

const cellClass =
  "rounded-lg data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground";
</script>
<template>
  <DatePicker class="w-72" name="event-date">
    <Label>Event date</Label>
    <DateField.Group
      full-width
      class="rounded-xl border border-border/80 bg-default shadow-sm"
      variant="secondary"
    >
      <DateField.Input v-slot="{ segment }">
        <DateField.Segment :segment="segment" />
      </DateField.Input>
      <DateField.Suffix>
        <DatePicker.Trigger class="text-muted">
          <DatePicker.TriggerIndicator />
        </DatePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <DatePicker.Popover class="border border-border/80 shadow-sm">
      <Calendar aria-label="Event date" class="rounded-2xl bg-surface p-2">
        <Calendar.Header>
          <Calendar.Heading class="font-medium text-foreground" />
          <Calendar.NavButton class="text-muted hover:bg-default" slot="previous" />
          <Calendar.NavButton class="text-muted hover:bg-default" slot="next" />
        </Calendar.Header>
        <Calendar.Grid>
          <Calendar.GridHeader v-slot="{ day }">
            <Calendar.HeaderCell class="text-xs text-muted">{{ day }}</Calendar.HeaderCell>
          </Calendar.GridHeader>
          <Calendar.GridBody v-slot="{ date }">
            <Calendar.Cell :class="cellClass" :date="date" />
          </Calendar.GridBody>
        </Calendar.Grid>
      </Calendar>
    </DatePicker.Popover>
  </DatePicker>
</template>
