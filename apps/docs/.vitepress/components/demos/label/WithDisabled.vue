<script setup lang="ts">
import { Input, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-1">
    <Label for="username" is-disabled>Username</Label>
    <Input id="username" class="w-64" is-disabled />
  </div>
</template>
