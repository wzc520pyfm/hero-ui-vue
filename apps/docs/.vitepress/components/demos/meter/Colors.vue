<script setup lang="ts">
import { Label, Meter } from "@hero-ui-vue/vue";

const colors = [
  { color: "default", label: "Default" },
  { color: "accent", label: "Accent" },
  { color: "success", label: "Success" },
  { color: "warning", label: "Warning" },
  { color: "danger", label: "Danger" },
] as const;
</script>

<template>
  <div class="flex w-96 flex-col gap-6">
    <Meter v-for="item in colors" :key="item.color" :color="item.color" :value="50">
      <Label>{{ item.label }}</Label>
      <Meter.Output />
      <Meter.Track>
        <Meter.Fill />
      </Meter.Track>
    </Meter>
  </div>
</template>
