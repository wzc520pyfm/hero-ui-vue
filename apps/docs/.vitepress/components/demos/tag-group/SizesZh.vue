<script setup lang="ts">
import { Label, Tag, TagGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-6">
      <TagGroup selection-mode="single" size="sm">
        <Label>小</Label>
        <TagGroup.List>
          <Tag>资讯</Tag>
          <Tag>旅行</Tag>
          <Tag>游戏</Tag>
        </TagGroup.List>
      </TagGroup>
      <TagGroup selection-mode="single" size="md">
        <Label>中</Label>
        <TagGroup.List>
          <Tag>资讯</Tag>
          <Tag>旅行</Tag>
          <Tag>游戏</Tag>
        </TagGroup.List>
      </TagGroup>
      <TagGroup selection-mode="single" size="lg">
        <Label>大</Label>
        <TagGroup.List>
          <Tag>资讯</Tag>
          <Tag>旅行</Tag>
          <Tag>游戏</Tag>
        </TagGroup.List>
      </TagGroup>
  </div>
</template>
