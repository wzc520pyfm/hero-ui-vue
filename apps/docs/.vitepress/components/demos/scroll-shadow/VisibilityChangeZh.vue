<script setup lang="ts">
import { ref } from "vue";
import { Card, ScrollShadow } from "@hero-ui-vue/vue";
import type { ScrollShadowVisibility } from "@hero-ui-vue/vue";

const images = [
  "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/robot1.jpeg",
  "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/avocado.jpeg",
  "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/oranges.jpeg",
];

const VISIBILITY_LABELS: Record<ScrollShadowVisibility, string> = {
  auto: "自动",
  both: "两侧",
  bottom: "底部",
  left: "左侧",
  none: "无",
  right: "右侧",
  top: "顶部",
};

const verticalState = ref<ScrollShadowVisibility>("none");
const horizontalState = ref<ScrollShadowVisibility>("none");
const paragraphs = Array.from({ length: 10 });
const cards = Array.from({ length: 10 });

const getRandomImage = (idx: number) => images[idx % images.length];
</script>
<template>
  <div class="w-full sm:max-w-sm">
    <div class="mb-8 flex flex-col gap-2">
      <div class="rounded bg-default p-4">
        <p class="text-sm font-semibold">垂直阴影状态：{{ VISIBILITY_LABELS[verticalState] }}</p>
      </div>
      <div class="w-full">
        <ScrollShadow
          class="max-h-[240px] p-4"
          orientation="vertical"
          @visibility-change="verticalState = $event"
        >
          <div class="space-y-4">
            <p v-for="(_, idx) in paragraphs" :key="`scroll-shadow-lorem-content-${idx}`">
              段落 {{ idx + 1 }}：Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
              pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit
              risus, sed porttitor quam. Morbi accumsan cursus enim, sed ultricies sapien.
            </p>
          </div>
        </ScrollShadow>
      </div>
    </div>

    <div class="flex flex-col gap-2">
      <div class="rounded bg-default p-4">
        <p class="text-sm font-semibold">水平阴影状态：{{ VISIBILITY_LABELS[horizontalState] }}</p>
      </div>
      <div class="w-full">
        <ScrollShadow
          class="p-4"
          orientation="horizontal"
          @visibility-change="horizontalState = $event"
        >
          <div class="flex flex-row gap-4">
            <Card
              v-for="(_, idx) in cards"
              :key="`scroll-shadow-lorem-cards-${idx}`"
              class="flex min-w-[200px] flex-row gap-3 p-1"
              variant="transparent"
            >
              <img
                alt="示例卡片"
                class="aspect-square h-16 w-16 shrink-0 rounded-xl object-cover select-none sm:h-20 sm:w-20"
                loading="lazy"
                :src="getRandomImage(idx)"
              />
              <div class="flex flex-1 flex-col justify-center gap-1">
                <Card.Title class="text-sm">连接未来</Card.Title>
                <Card.Description class="text-xs">今天 18:30</Card.Description>
              </div>
            </Card>
          </div>
        </ScrollShadow>
      </div>
    </div>
  </div>
</template>
