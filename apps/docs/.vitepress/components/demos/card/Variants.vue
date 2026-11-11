<script setup lang="ts">
import { Card } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <Card v-for="item in [
      { variant: 'transparent' as const, title: 'Transparent', desc: 'Minimal prominence with transparent background', body: 'Use for less important content or nested cards' },
      { variant: 'default' as const, title: 'Default', desc: 'Standard card appearance (bg-surface)', body: 'The default card variant for most use cases' },
      { variant: 'secondary' as const, title: 'Secondary', desc: 'Medium prominence (bg-surface-secondary)', body: 'Use to draw moderate attention' },
      { variant: 'tertiary' as const, title: 'Tertiary', desc: 'Higher prominence (bg-surface-tertiary)', body: 'Use for primary or featured content' },
    ]" :key="item.variant" class="w-[320px]" :variant="item.variant">
      <Card.Header>
        <Card.Title>{{ item.title }}</Card.Title>
        <Card.Description>{{ item.desc }}</Card.Description>
      </Card.Header>
      <Card.Content>
        <p>{{ item.body }}</p>
      </Card.Content>
    </Card>
  </div>
</template>
