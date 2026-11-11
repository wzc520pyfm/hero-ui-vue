<script setup lang="ts">
import { Input, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-1.5">
      <Label class="text-xs font-semibold tracking-wide text-accent uppercase" for="repo">
        Repository
      </Label>
      <Input class="w-64 bg-field" id="repo" placeholder="heroui/react" />
    </div>
</template>
