<script setup lang="ts">
import { Accordion } from "@hero-ui-vue/vue";

const items = [
  {
    title: "Getting Started",
    content:
      "Learn the basics of HeroUI and how to integrate it into your Vue project. This section covers installation, setup, and your first component.",
  },
  {
    title: "Core Concepts",
    content:
      "Understand the fundamental concepts behind HeroUI, including the compound component pattern, styling with Tailwind CSS, and accessibility features.",
  },
  {
    title: "Advanced Usage",
    content:
      "Explore advanced features like custom variants, theme customization, and integration with other libraries in your Vue ecosystem.",
  },
  {
    title: "Best Practices",
    content:
      "Follow our recommended best practices for building performant, accessible, and maintainable applications with HeroUI components.",
  },
];
</script>
<template>
  <Accordion allows-multiple-expanded class="w-full max-w-md">
    <Accordion.Item v-for="item in items" :key="item.title">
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
</template>
