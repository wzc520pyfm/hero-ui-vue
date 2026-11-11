<script setup lang="ts">
import { Switch } from "@hero-ui-vue/vue";
</script>
<template>
    <Switch #default="{ isSelected }">
      <Switch.Content>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <template v-if="isSelected">Enabled</template>
        <template v-else>Disabled</template>
      </Switch.Content>
    </Switch>
</template>
