<script setup lang="ts">
import { Checkbox, Description } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox is-disabled id="feature">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        高级功能
      </Checkbox.Content>
      <Description>
        该功能即将推出
      </Description>
    </Checkbox>
</template>
