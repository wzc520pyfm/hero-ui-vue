<script setup lang="ts">
import { Input, Label } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex flex-col gap-1">
    <Label for="password" is-invalid>Password</Label>
    <Input id="password" class="w-64" is-invalid type="password" />
  </div>
</template>
