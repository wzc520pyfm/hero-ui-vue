<script setup lang="ts">
import { ref } from "vue";
import { Accordion, Button, useDisclosureGroupNavigation } from "@hero-ui-vue/vue";
import { ChevronDown, ChevronUp } from "../../icons";

const items = [
  {
    id: "getting-started",
    title: "Getting Started",
    content:
      "Learn the basics of HeroUI and how to integrate it into your Vue project. This section covers installation, setup, and your first component.",
  },
  {
    id: "core-concepts",
    title: "Core Concepts",
    content:
      "Understand the fundamental concepts behind HeroUI, including the compound component pattern, styling with Tailwind CSS, and accessibility features.",
  },
  {
    id: "advanced-usage",
    title: "Advanced Usage",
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
        Expanded: <strong>{{ [...expandedKeys].join(", ") || "none" }}</strong>
      </p>
      <div class="flex gap-2">
        <Button
          aria-label="Previous item"
          :is-disabled="isPrevDisabled"
          size="sm"
          variant="secondary"
          @press="onPrevious"
        >
          <ChevronUp class="size-4" />
        </Button>
        <Button
          aria-label="Next item"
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
