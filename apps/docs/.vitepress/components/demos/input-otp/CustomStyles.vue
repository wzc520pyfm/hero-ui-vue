<script setup lang="ts">
import { InputOTP, Label, Link } from "@hero-ui-vue/vue";

const slotClass =
  "rounded-lg border-border/80 bg-default data-[active=true]:border-accent/40 data-[active=true]:bg-accent-soft";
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
