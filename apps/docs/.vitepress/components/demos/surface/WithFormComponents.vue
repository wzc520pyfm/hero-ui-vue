<script setup lang="ts">
import { Surface } from "@hero-ui-vue/vue";
</script>
<template>
  <Surface class="flex min-w-[320px] flex-col gap-4 rounded-3xl p-6" variant="default">
    <p class="text-sm text-muted">
      Official Hero UI nests Input and TextArea here. Form controls are not in this Vue batch, so this example uses native fields to show Surface context.
    </p>
    <input class="rounded-medium border bg-transparent px-3 py-2" placeholder="Input with secondary variant" />
    <textarea class="rounded-medium border bg-transparent px-3 py-2" placeholder="TextArea with secondary variant" rows="3" />
  </Surface>
</template>
