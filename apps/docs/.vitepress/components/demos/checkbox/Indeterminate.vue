<script setup lang="ts">
import { ref } from "vue";
import { Checkbox, Description } from "@hero-ui-vue/vue";

const isIndeterminate = ref(true);
const isSelected = ref(false);
</script>
<template>
    <Checkbox v-model:is-selected="isSelected" id="select-all" :is-indeterminate="isIndeterminate">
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
