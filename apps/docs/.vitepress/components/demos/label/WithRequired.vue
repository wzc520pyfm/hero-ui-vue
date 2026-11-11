<script setup lang="ts">
import { Input, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-1">
    <Label for="email" is-required>Email Address</Label>
    <Input id="email" class="w-64" type="email" />
  </div>
</template>
