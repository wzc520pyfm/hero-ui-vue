<script setup lang="ts">
import { Switch } from "@hero-ui-vue/vue";
</script>
<template>
    <Switch data-custom="foo">
      <Switch.Content>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        Enable notifications
      </Switch.Content>
    </Switch>
</template>
