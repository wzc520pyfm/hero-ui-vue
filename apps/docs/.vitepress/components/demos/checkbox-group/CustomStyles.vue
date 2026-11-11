<script setup lang="ts">
import { Checkbox, CheckboxGroup, Description, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <CheckboxGroup class="gap-3 **:data-[slot=checkbox]:mt-0" :default-value="['email']" name="notification-channels">
      <Label>
        Notification channels
      </Label>
      <Description>
        Choose how we should reach you for account updates.
      </Description>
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
