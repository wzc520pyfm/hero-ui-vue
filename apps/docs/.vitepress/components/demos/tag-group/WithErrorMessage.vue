<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, ErrorMessage, Label, Tag, TagGroup } from "@hero-ui-vue/vue";
import type { Selection } from "@hero-ui-vue/vue";

const selected = ref<Selection>(new Set());
const selectedList = computed(() => (selected.value === "all" ? [] : Array.from(selected.value)));
const isInvalid = computed(() => selected.value !== "all" && selectedList.value.length === 0);

function onSelectionChange(keys: Selection) {
  selected.value = keys;
}
</script>
<template>
  <TagGroup :selected-keys="selected" selection-mode="multiple" @selection-change="onSelectionChange">
    <Label>Amenities</Label>
    <TagGroup.List>
      <Tag id="laundry">Laundry</Tag>
      <Tag id="fitness">Fitness center</Tag>
      <Tag id="parking">Parking</Tag>
      <Tag id="pool">Swimming pool</Tag>
      <Tag id="breakfast">Breakfast</Tag>
    </TagGroup.List>
    <Description>
      {{ isInvalid ? "Select at least one category" : "Selected: " + selectedList.join(", ") }}
    </Description>
    <ErrorMessage>
      <template v-if="isInvalid">Please select at least one category</template>
    </ErrorMessage>
  </TagGroup>
</template>
