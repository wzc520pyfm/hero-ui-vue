<script setup lang="ts">
import { Label, Meter } from "@hero-ui-vue/vue";

const colors = [
  { color: "default", label: "默认" },
  { color: "accent", label: "强调" },
  { color: "success", label: "成功" },
  { color: "warning", label: "警告" },
  { color: "danger", label: "危险" },
] as const;
</script>

<template>
  <div class="flex w-64 flex-col gap-6">
    <Meter v-for="item in colors" :key="item.color" :color="item.color" :value="50">
      <Label>{{ item.label }}</Label>
      <Meter.Output />
      <Meter.Track>
        <Meter.Fill />
      </Meter.Track>
    </Meter>
  </div>
</template>
