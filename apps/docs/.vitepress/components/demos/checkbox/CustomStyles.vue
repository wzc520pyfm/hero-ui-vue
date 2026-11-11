<script setup lang="ts">
import { Checkbox } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox id="custom">
      <Checkbox.Content>
        <Checkbox.Control class="bg-success-soft before:bg-success">
          <Checkbox.Indicator class="**:data-[slot=checkbox-default-indicator--checkmark]:text-success-foreground" />
        </Checkbox.Control>
        Custom styled checkbox
      </Checkbox.Content>
    </Checkbox>
</template>
