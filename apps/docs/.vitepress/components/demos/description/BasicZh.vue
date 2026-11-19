<script setup lang="ts">
import { Description, Input, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-1">
      <Label for="email">
        邮箱
      </Label>
      <Input aria-describedby="email-description" class="w-64" id="email" placeholder="you@example.com" type="email" />
      <Description id="email-description">
        我们不会将你的邮箱分享给任何人。
      </Description>
    </div>
</template>
