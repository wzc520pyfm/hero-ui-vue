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
        全选
      </Checkbox.Content>
      <Description>
        展示部分选中状态（短横线图标）
      </Description>
    </Checkbox>
</template>
