<script setup lang="ts">
import { ref } from "vue";
import { Input } from "@hero-ui-vue/vue";

const value = ref("heroui.com");
</script>
<template>
    <div class="flex w-80 flex-col gap-2">
      <Input v-model="value" aria-label="域名" placeholder="域名" />
      <span class="px-1 text-sm text-muted">
        https://
        {{ value || "你的域名" }}
      </span>
    </div>
</template>
