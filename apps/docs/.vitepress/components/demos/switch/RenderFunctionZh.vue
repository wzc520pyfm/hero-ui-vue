<script setup lang="ts">
import { Switch } from "@hero-ui-vue/vue";
</script>
<template>
    <Switch data-custom="foo">
      <Switch.Content>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        启用通知
      </Switch.Content>
    </Switch>
</template>
