<script setup lang="ts">
import { Label, Tag, TagGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-8">
      <TagGroup selection-mode="single" variant="default">
        <Label>Default</Label>
        <TagGroup.List>
          <Tag>News</Tag>
          <Tag>Travel</Tag>
          <Tag>Gaming</Tag>
        </TagGroup.List>
      </TagGroup>
      <TagGroup selection-mode="single" variant="surface">
        <Label>Surface</Label>
        <TagGroup.List>
          <Tag>News</Tag>
          <Tag>Travel</Tag>
          <Tag>Gaming</Tag>
        </TagGroup.List>
      </TagGroup>
  </div>
</template>
