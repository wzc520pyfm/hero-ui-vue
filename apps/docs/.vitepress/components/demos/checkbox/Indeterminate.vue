<script setup lang="ts">
import { ref } from "vue";
import { Checkbox, Description } from "@hero-ui-vue/vue";

const isIndeterminate = ref(true);
const isSelected = ref(false);

function onChange(selected: boolean) {
  isSelected.value = selected;
  isIndeterminate.value = false;
}
</script>
<template>
    <Checkbox id="select-all" :is-indeterminate="isIndeterminate" :is-selected="isSelected" @change="onChange">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        Select all
      </Checkbox.Content>
      <Description>
        Shows indeterminate state (dash icon)
      </Description>
    </Checkbox>
</template>
