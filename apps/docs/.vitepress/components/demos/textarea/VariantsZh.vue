<script setup lang="ts">
import { TextArea } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-[280px] flex-col gap-2">
      <TextArea full-width placeholder="主要文本域" variant="primary" />
      <TextArea full-width placeholder="次要文本域" variant="secondary" />
    </div>
</template>
