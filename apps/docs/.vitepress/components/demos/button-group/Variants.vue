<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
const variants = ["primary", "secondary", "tertiary", "outline", "ghost", "danger"] as const;
</script>
<template>
  <div class="flex flex-col gap-4">
    <ButtonGroup v-for="variant in variants" :key="variant" :variant="variant">
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </ButtonGroup>
  </div>
</template>
