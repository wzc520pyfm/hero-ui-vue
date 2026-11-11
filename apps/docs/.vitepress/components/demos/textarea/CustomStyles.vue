<script setup lang="ts">
import { TextArea } from "@hero-ui-vue/vue";
</script>
<template>
    <TextArea aria-label="Notes" :class="`h-28 w-full max-w-xs text-sm text-neutral-800 placeholder:text-neutral-400 dark:text-neutral-100 dark:placeholder:text-neutral-500 ${fieldClass}`" placeholder="Add a note..." />
</template>
