<script setup lang="ts">
import { Typography, type TypographyType } from "@hero-ui-vue/vue";
const scale: { label: string; meta: string; sample: string; type: TypographyType }[] = [
  { label: "h1", meta: "36px / 600", sample: "Build better interfaces", type: "h1" },
  { label: "h2", meta: "30px / 600", sample: "Built for the intelligence age", type: "h2" },
  { label: "h3", meta: "24px / 600", sample: "Pricing on your terms", type: "h3" },
  { label: "h4", meta: "20px / 600", sample: "Apply to the startup program", type: "h4" },
  { label: "h5", meta: "18px / 600", sample: "Card titles", type: "h5" },
  { label: "h6", meta: "16px / 600", sample: "Smaller feature headers", type: "h6" },
  { label: "body", meta: "16px / 400", sample: "Body copy for product UI.", type: "body" },
  { label: "body-sm", meta: "14px / 400", sample: "Secondary descriptions.", type: "body-sm" },
  { label: "body-xs", meta: "12px / 400", sample: "Fine print and captions.", type: "body-xs" },
  { label: "code", meta: "monospace", sample: "const x = 1", type: "code" },
];
</script>
<template>
  <div class="flex max-w-2xl flex-col gap-5">
    <div v-for="item in scale" :key="item.type" class="flex flex-col gap-1">
      <p class="text-xs text-muted">{{ item.label }} · {{ item.meta }}</p>
      <Typography :type="item.type">{{ item.sample }}</Typography>
    </div>
  </div>
</template>
