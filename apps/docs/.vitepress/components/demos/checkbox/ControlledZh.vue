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
          邮件通知
        </Checkbox.Content>
      </Checkbox>
      <p class="text-sm text-muted">
        状态： 
        <span class="font-medium">
          <template v-if="isSelected">已勾选</template>
        <template v-else>未勾选</template>
        </span>
      </p>
    </div>
</template>
