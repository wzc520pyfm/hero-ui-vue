<script setup lang="ts">
import { Switch } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-4">
      <Switch>
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          标签在后
        </Switch.Content>
      </Switch>
      <Switch>
        <Switch.Content>
          标签在前
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
        </Switch.Content>
      </Switch>
    </div>
</template>
