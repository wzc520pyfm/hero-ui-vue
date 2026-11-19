<script setup lang="ts">
import { Switch } from "@hero-ui-vue/vue";
</script>
<template>
    <Switch #default="{ isSelected }">
      <Switch.Content>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <template v-if="isSelected">已开启</template>
        <template v-else>已关闭</template>
      </Switch.Content>
    </Switch>
</template>
