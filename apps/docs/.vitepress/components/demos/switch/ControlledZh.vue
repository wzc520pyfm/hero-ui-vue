<script setup lang="ts">
import { ref } from "vue";
import { Switch } from "@hero-ui-vue/vue";

const isSelected = ref(false);
</script>
<template>
  <div class="flex flex-col gap-4">
    <Switch v-model:is-selected="isSelected">
      <Switch.Content>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>启用通知</Switch.Content>
    </Switch>
    <p class="text-sm text-muted">开关{{ isSelected ? "已打开" : "已关闭" }}</p>
  </div>
</template>
