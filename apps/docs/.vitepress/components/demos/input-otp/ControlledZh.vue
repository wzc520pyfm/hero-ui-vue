<script setup lang="ts">
import { ref } from "vue";
import { Description, InputOTP, Label } from "@hero-ui-vue/vue";

const value = ref("");
</script>
<template>
    <div class="flex w-[280px] flex-col gap-2">
      <Label>
        验证账户
      </Label>
      <InputOTP v-model="value" :max-length="6">
        <InputOTP.Group>
          <InputOTP.Slot :index="0" />
          <InputOTP.Slot :index="1" />
          <InputOTP.Slot :index="2" />
        </InputOTP.Group>
        <InputOTP.Separator />
        <InputOTP.Group>
          <InputOTP.Slot :index="3" />
          <InputOTP.Slot :index="4" />
          <InputOTP.Slot :index="5" />
        </InputOTP.Group>
      </InputOTP>
      <Description>
        <template v-if="value.length > 0">
        值： 
        {{ value }}
         (
        {{ value.length }}
        /6) •
        {{ " " }}
        <button class="font-medium text-foreground underline" @click="() => (value = '')">
          Clear
        </button>
        </template>
        <template v-else>请输入 6 位验证码</template>
      </Description>
    </div>
</template>
