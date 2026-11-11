<script setup lang="ts">
import { Label, Tag, TagGroup } from "@hero-ui-vue/vue";
</script>
<template>
  <TagGroup selection-mode="multiple">
    <Label>Interests</Label>
    <TagGroup.List>
      <Tag id="design">Design</Tag>
      <Tag id="engineering">Engineering</Tag>
      <Tag id="product">Product</Tag>
    </TagGroup.List>
  </TagGroup>
</template>
