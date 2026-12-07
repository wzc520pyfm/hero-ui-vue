<script setup lang="ts">
import { ref } from "vue";
import { Accordion, Button, useDisclosureGroupNavigation } from "@hero-ui-vue/vue";
import { ChevronDown, ChevronUp } from "../../icons";

const items = [
  {
    id: "getting-started",
    title: "快速开始",
    content: "了解 HeroUI 的基础知识，以及如何将其集成到你的 React 项目中。本节涵盖安装、配置和你的第一个组件。",
  },
  {
    id: "core-concepts",
    title: "核心概念",
    content: "理解 HeroUI 背后的核心概念，包括复合组件模式、使用 Tailwind CSS 进行样式设计，以及无障碍特性。",
  },
  {
    id: "advanced-usage",
    title: "高级用法",
    content: "探索高级特性，例如自定义变体、主题定制，以及与 React 生态中其他库的集成。",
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
      <p class="text-sm text-muted">已展开：<strong>{{ [...expandedKeys].join("、") || "无" }}</strong></p>
      <div class="flex gap-2">
        <Button aria-label="上一项" :is-disabled="isPrevDisabled" size="sm" variant="secondary" @press="onPrevious"><ChevronUp class="size-4" /></Button>
        <Button aria-label="下一项" :is-disabled="isNextDisabled" size="sm" variant="secondary" @press="onNext"><ChevronDown class="size-4" /></Button>
      </div>
    </div>
    <Accordion v-model:expanded-keys="expandedKeys">
      <Accordion.Item v-for="item in items" :key="item.id" :id="item.id">
        <Accordion.Heading>
          <Accordion.Trigger>{{ item.title }}<Accordion.Indicator /></Accordion.Trigger>
        </Accordion.Heading>
        <Accordion.Panel>
          <Accordion.Body>{{ item.content }}</Accordion.Body>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  </div>
</template>
