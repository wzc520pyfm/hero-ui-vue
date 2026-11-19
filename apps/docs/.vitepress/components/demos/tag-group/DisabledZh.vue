<script setup lang="ts">
import { Description, Label, Tag, TagGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <TagGroup selection-mode="single">
      <Label>已禁用的标签</Label>
      <TagGroup.List>
        <Tag is-disabled>资讯</Tag>
        <Tag>旅行</Tag>
        <Tag is-disabled>游戏</Tag>
      </TagGroup.List>
      <Description>部分标签已禁用</Description>
    </TagGroup>
    <TagGroup :disabled-keys="['travel']" selection-mode="single">
      <Label>禁用的键</Label>
      <TagGroup.List>
        <Tag id="news">资讯</Tag>
        <Tag id="travel">旅行</Tag>
        <Tag id="gaming">游戏</Tag>
      </TagGroup.List>
      <Description>通过 disabledKeys 属性禁用的标签</Description>
    </TagGroup>
  </div>
</template>
