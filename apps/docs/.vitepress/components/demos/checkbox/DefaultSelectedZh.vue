<script setup lang="ts">
import { Checkbox } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox default-selected id="default-notifications">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        启用邮件通知
      </Checkbox.Content>
    </Checkbox>
</template>
