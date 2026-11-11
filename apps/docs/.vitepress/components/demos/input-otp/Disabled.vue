<script setup lang="ts">
import { Description, Input, InputOTP, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-[280px] flex-col gap-2">
      <Label is-disabled>
        Verify account
      </Label>
      <Description>
        Code verification is currently disabled
      </Description>
      <InputOTP is-disabled :max-length="6">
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
