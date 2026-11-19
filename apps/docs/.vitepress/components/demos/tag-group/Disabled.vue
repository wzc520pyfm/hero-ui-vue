<script setup lang="ts">
import { Description, Label, Tag, TagGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-4">
    <TagGroup selection-mode="single">
      <Label>Disabled Tags</Label>
      <TagGroup.List>
        <Tag is-disabled>News</Tag>
        <Tag>Travel</Tag>
        <Tag is-disabled>Gaming</Tag>
      </TagGroup.List>
      <Description>Some tags are disabled</Description>
    </TagGroup>
    <TagGroup :disabled-keys="['travel']" selection-mode="single">
      <Label>Disabled Keys</Label>
      <TagGroup.List>
        <Tag id="news">News</Tag>
        <Tag id="travel">Travel</Tag>
        <Tag id="gaming">Gaming</Tag>
      </TagGroup.List>
      <Description>Tags disabled via disabledKeys prop</Description>
    </TagGroup>
  </div>
</template>
