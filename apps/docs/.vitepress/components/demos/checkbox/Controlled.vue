<script setup lang="ts">
import { ref } from "vue";
import { Checkbox } from "@hero-ui-vue/vue";

const isSelected = ref(true);
</script>
<template>
    <div class="flex flex-col gap-3">
      <Checkbox v-model:is-selected="isSelected" id="email-notifications">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          Email notifications
        </Checkbox.Content>
      </Checkbox>
      <p class="text-sm text-muted">
        Status: 
        <span class="font-medium">
          <template v-if="isSelected">Enabled</template>
        <template v-else>Disabled</template>
        </span>
      </p>
    </div>
</template>
