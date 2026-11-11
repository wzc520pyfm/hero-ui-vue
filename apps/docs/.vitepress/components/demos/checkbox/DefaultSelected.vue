<script setup lang="ts">
import { Checkbox } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox default-selected id="default-notifications">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        Enable email notifications
      </Checkbox.Content>
    </Checkbox>
</template>
