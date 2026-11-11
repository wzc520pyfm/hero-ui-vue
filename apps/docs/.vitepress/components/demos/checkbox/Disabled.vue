<script setup lang="ts">
import { Checkbox, Description } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox is-disabled id="feature">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        Premium Feature
      </Checkbox.Content>
      <Description>
        This feature is coming soon
      </Description>
    </Checkbox>
</template>
