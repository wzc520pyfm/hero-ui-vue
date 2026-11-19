<script setup lang="ts">
import { DateField, DateRangePicker, Label, RangeCalendar } from "@hero-ui-vue/vue";
</script>
<template>
  <DateRangePicker class="w-80" end-name="checkout" start-name="checkin">
    <Label>Stay dates</Label>
    <DateField.Group
      full-width
      class="rounded-xl border border-border/80 bg-default shadow-sm"
      variant="secondary"
    >
      <DateField.Input v-slot="{ segment }" :slot="'start'">
        <DateField.Segment :segment="segment" />
      </DateField.Input>
      <DateRangePicker.RangeSeparator class="text-muted" />
      <DateField.Input v-slot="{ segment }" :slot="'end'">
        <DateField.Segment :segment="segment" />
      </DateField.Input>
      <DateField.Suffix>
        <DateRangePicker.Trigger class="text-muted">
          <DateRangePicker.TriggerIndicator />
        </DateRangePicker.Trigger>
      </DateField.Suffix>
    </DateField.Group>
    <DateRangePicker.Popover class="border border-border/80 shadow-sm">
      <RangeCalendar aria-label="Stay dates" class="rounded-2xl bg-surface p-2">
        <RangeCalendar.Header>
          <RangeCalendar.Heading class="font-medium text-foreground" />
          <RangeCalendar.NavButton class="text-muted hover:bg-default" slot="previous" />
          <RangeCalendar.NavButton class="text-muted hover:bg-default" slot="next" />
        </RangeCalendar.Header>
        <RangeCalendar.Grid>
          <RangeCalendar.GridHeader v-slot="{ day }">
            <RangeCalendar.HeaderCell class="text-xs text-muted">{{ day }}</RangeCalendar.HeaderCell>
          </RangeCalendar.GridHeader>
          <RangeCalendar.GridBody v-slot="{ date }">
            <RangeCalendar.Cell :date="date" />
          </RangeCalendar.GridBody>
        </RangeCalendar.Grid>
      </RangeCalendar>
    </DateRangePicker.Popover>
  </DateRangePicker>
</template>
