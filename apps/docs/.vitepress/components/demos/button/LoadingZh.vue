<script setup lang="ts">
import { Button, Spinner } from "@hero-ui-vue/vue";
</script>
<template>
  <Button is-pending>
    <template #default="{ isPending }">
      <Spinner v-if="isPending" color="current" size="sm" />
      上传中…
    </template>
  </Button>
</template>
