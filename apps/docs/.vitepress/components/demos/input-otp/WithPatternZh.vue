<script setup lang="ts">
import { Description, Input, InputOTP, Label, REGEXP_ONLY_CHARS } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-[280px] flex-col gap-2">
      <Label>
        输入验证码（仅字母）
      </Label>
      <Description>
        仅允许输入字母
      </Description>
      <InputOTP :max-length="6" :pattern="REGEXP_ONLY_CHARS">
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
    </div>
</template>
