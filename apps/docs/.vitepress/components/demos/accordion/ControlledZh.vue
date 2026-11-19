<script setup lang="ts">
import { ref } from "vue";
import { Accordion, Button, useDisclosureGroupNavigation } from "@hero-ui-vue/vue";
import { ChevronDown, ChevronUp } from "../../icons";

const items = [
  {
    id: "getting-started",
    title: "快速开始",
    content:
      "Learn the basics of HeroUI and how to integrate it into your Vue project. This section covers installation, setup, and your first component.",
  },
  {
    id: "core-concepts",
    title: "核心概念",
    content:
      "理解 HeroUI 背后的核心概念，包括复合组件模式、使用 Tailwind CSS 进行样式设计，以及无障碍特性。",
  },
  {
    id: "advanced-usage",
    title: "高级用法",
    content:
      "Explore advanced features like custom variants, theme customization, and integration with other libraries in your Vue ecosystem.",
  },
];

const expandedKeys = ref(new Set<string | number>(["getting-started"]));
const itemIds = items.map((item) => item.id);
const { isNextDisabled, isPrevDisabled, onNext, onPrevious } = useDisclosureGroupNavigation({
  expandedKeys,
  itemIds,
  onExpandedChange: (keys) => {
    expandedKeys.value = keys;
  },
});
</script>
<template>
  <div class="w-full max-w-md">
    <div class="mb-4 flex items-center justify-between">
      <p class="text-sm text-muted">
        已展开： <strong>{{ [...expandedKeys].join(", ") || "none" }}</strong>
      </p>
      <div class="flex gap-2">
        <Button
          aria-label="上一项"
          :is-disabled="isPrevDisabled"
          size="sm"
          variant="secondary"
          @press="onPrevious"
        >
          <ChevronUp class="size-4" />
        </Button>
        <Button
          aria-label="下一项"
          :is-disabled="isNextDisabled"
          size="sm"
          variant="secondary"
          @press="onNext"
        >
          <ChevronDown class="size-4" />
        </Button>
      </div>
    </div>
    <Accordion v-model:expanded-keys="expandedKeys">
      <Accordion.Item v-for="item in items" :key="item.id" :id="item.id">
        <Accordion.Heading>
          <Accordion.Trigger>
            {{ item.title }}
            <Accordion.Indicator />
          </Accordion.Trigger>
        </Accordion.Heading>
        <Accordion.Panel>
          <Accordion.Body>{{ item.content }}</Accordion.Body>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  </div>
</template>
