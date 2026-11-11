<script setup lang="ts">
import { Checkbox } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox name="basic-terms">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        Accept terms and conditions
      </Checkbox.Content>
    </Checkbox>
</template>
