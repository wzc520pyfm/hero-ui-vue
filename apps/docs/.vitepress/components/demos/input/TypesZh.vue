<script setup lang="ts">
import { Input, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-80 flex-col gap-4">
      <div class="flex flex-col gap-1">
        <Label for="input-type-email">
          邮箱
        </Label>
        <Input id="input-type-email" placeholder="jane@example.com" type="email" />
      </div>
      <div class="flex flex-col gap-1">
        <Label for="input-type-number">
          年龄
        </Label>
        <Input id="input-type-number" :min="0" placeholder="30" type="number" />
      </div>
      <div class="flex flex-col gap-1">
        <Label for="input-type-password">
          密码
        </Label>
        <Input id="input-type-password" placeholder="••••••••" type="password" />
      </div>
    </div>
</template>
