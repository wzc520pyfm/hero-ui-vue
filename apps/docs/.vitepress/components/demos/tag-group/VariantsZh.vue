<script setup lang="ts">
import { Label, Tag, TagGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-8">
      <TagGroup selection-mode="single" variant="default">
        <Label>默认</Label>
        <TagGroup.List>
          <Tag>资讯</Tag>
          <Tag>旅行</Tag>
          <Tag>游戏</Tag>
        </TagGroup.List>
      </TagGroup>
      <TagGroup selection-mode="single" variant="surface">
        <Label>表面</Label>
        <TagGroup.List>
          <Tag>资讯</Tag>
          <Tag>旅行</Tag>
          <Tag>游戏</Tag>
        </TagGroup.List>
      </TagGroup>
  </div>
</template>
