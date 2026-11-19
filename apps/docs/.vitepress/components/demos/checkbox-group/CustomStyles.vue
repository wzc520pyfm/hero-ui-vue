<script setup lang="ts">
import { Checkbox, CheckboxGroup, Description, Label } from "@hero-ui-vue/vue";

const controlClassName = "bg-success-soft before:bg-success";
const indicatorClassName =
  "**:data-[slot=checkbox-default-indicator--checkmark]:text-success-foreground";

const channels = [
  { label: "Email", value: "email" },
  { label: "SMS", value: "sms" },
  { label: "Push", value: "push" },
] as const;
</script>
<template>
  <CheckboxGroup
    class="gap-3 **:data-[slot=checkbox]:mt-0"
    :default-value="['email']"
    name="notification-channels"
  >
    <Label>Notification channels</Label>
    <Description>Choose how we should reach you for account updates.</Description>
    <Checkbox v-for="{ label, value } in channels" :key="value" :value="value">
      <Checkbox.Content>
        <Checkbox.Control :class="controlClassName">
          <Checkbox.Indicator :class="indicatorClassName" />
        </Checkbox.Control>
        {{ label }}
      </Checkbox.Content>
    </Checkbox>
  </CheckboxGroup>
</template>
