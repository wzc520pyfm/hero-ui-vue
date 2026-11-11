<script setup lang="ts">
import { Alert } from "@hero-ui-vue/vue";
</script>
<template>
  <Alert class="max-w-xl border border-purple-400">
    <Alert.Indicator />
    <Alert.Content>
      <Alert.Title>Custom styles</Alert.Title>
      <Alert.Description>Alerts accept class and stay composable.</Alert.Description>
    </Alert.Content>
  </Alert>
</template>
