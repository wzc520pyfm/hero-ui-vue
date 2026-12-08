<script setup lang="ts">
import { Chip, Separator } from "@hero-ui-vue/vue";
import { CircleDashed } from "../../icons";

const sizes = ["lg", "md", "sm"] as const;
const sizeLabels: Record<(typeof sizes)[number], string> = {
  lg: "大",
  md: "中",
  sm: "小",
};

const variants = ["primary", "secondary", "tertiary", "soft"] as const;
const variantLabels: Record<(typeof variants)[number], string> = {
  primary: "主要",
  secondary: "次要",
  tertiary: "第三",
  soft: "柔和",
};

const colors = ["accent", "default", "success", "warning", "danger"] as const;
const colorLabels: Record<(typeof colors)[number], string> = {
  accent: "强调",
  default: "默认",
  success: "成功",
  warning: "警告",
  danger: "危险",
};
</script>
<template>
  <div class="flex flex-col gap-8 overflow-x-auto">
    <template v-for="(size, index) in sizes" :key="size">
      <div class="flex flex-col gap-4">
        <h3 class="text-sm font-semibold text-muted">{{ sizeLabels[size] }}</h3>
        <!-- Color labels header -->
        <div class="flex items-center gap-3">
          <div class="w-24 shrink-0" />
          <div v-for="color in colors" :key="color" class="flex shrink-0 items-center justify-center" :style="{ width: '130px' }">
            <span class="text-xs text-muted">{{ colorLabels[color] }}</span>
          </div>
        </div>
        <div class="flex flex-col gap-3">
          <div v-for="variant in variants" :key="variant" class="flex items-center gap-3">
            <div class="w-24 shrink-0 text-sm text-muted">{{ variantLabels[variant] }}</div>
            <div v-for="color in colors" :key="color" class="flex shrink-0 items-center justify-center" :style="{ width: '130px' }">
              <Chip :color="color" :size="size" :variant="variant">
                <CircleDashed /><Chip.Label>标签</Chip.Label><CircleDashed />
              </Chip>
            </div>
          </div>
        </div>
      </div>
      <Separator v-if="index < sizes.length - 1" />
    </template>
  </div>
</template>
