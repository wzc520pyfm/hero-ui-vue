<script setup lang="ts">
import { Input, InputOTP, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-[280px] flex-col gap-2">
      <Label>
        Enter PIN
      </Label>
      <InputOTP :max-length="4">
        <InputOTP.Group>
          <InputOTP.Slot :index="0" />
          <InputOTP.Slot :index="1" />
          <InputOTP.Slot :index="2" />
          <InputOTP.Slot :index="3" />
        </InputOTP.Group>
      </InputOTP>
    </div>
</template>
