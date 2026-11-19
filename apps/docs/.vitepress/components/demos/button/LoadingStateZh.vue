<script setup lang="ts">
import { ref } from "vue";
import { Button, Spinner } from "@hero-ui-vue/vue";
import { Paperclip } from "../../icons";

const isLoading = ref(false);

function handlePress() {
  isLoading.value = true;
  setTimeout(() => {
    isLoading.value = false;
  }, 2000);
}
</script>
<template>
  <Button :is-pending="isLoading" @press="handlePress">
    <template #default="{ isPending }">
      <Spinner v-if="isPending" color="current" size="sm" />
      <Paperclip v-else />
      {{ isPending ? "上传中…" : "上传文件" }}
    </template>
  </Button>
</template>
