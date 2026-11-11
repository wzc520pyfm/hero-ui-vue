<script setup lang="ts">
import { Input, InputOTP, Label, Link } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-72 flex-col gap-2">
      <Label>
        Verify account
      </Label>
      <InputOTP :max-length="6">
        <InputOTP.Group>
          <InputOTP.Slot :class="slotClass" :index="0" />
          <InputOTP.Slot :class="slotClass" :index="1" />
          <InputOTP.Slot :class="slotClass" :index="2" />
        </InputOTP.Group>
        <InputOTP.Separator class="bg-border" />
        <InputOTP.Group>
          <InputOTP.Slot :class="slotClass" :index="3" />
          <InputOTP.Slot :class="slotClass" :index="4" />
          <InputOTP.Slot :class="slotClass" :index="5" />
        </InputOTP.Group>
      </InputOTP>
      <Link class="text-sm text-link" href="#">
        Resend code
      </Link>
    </div>
</template>
