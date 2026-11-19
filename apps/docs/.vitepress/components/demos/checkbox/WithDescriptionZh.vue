<script setup lang="ts">
import { Checkbox, Description } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox name="description-notifications">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        邮件通知
      </Checkbox.Content>
      <Description>
        当有人在评论中提及您时收到通知
      </Description>
    </Checkbox>
</template>
