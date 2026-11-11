<script setup lang="ts">
import { ref } from "vue";
import { Switch } from "@hero-ui-vue/vue";

const isSelected = ref(false);
</script>
<template>
    <div class="flex flex-col gap-4">
      <Switch v-model:is-selected="isSelected">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Enable notifications
        </Switch.Content>
      </Switch>
      <p class="text-sm text-muted">
        Switch is 
        <template v-if="isSelected">on</template>
        <template v-else>off</template>
      </p>
    </div>
</template>
