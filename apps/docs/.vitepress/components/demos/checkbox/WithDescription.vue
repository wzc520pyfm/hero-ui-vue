<script setup lang="ts">
import { Checkbox, Description } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox name="description-notifications">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        Email notifications
      </Checkbox.Content>
      <Description>
        Get notified when someone mentions you in a comment
      </Description>
    </Checkbox>
</template>
