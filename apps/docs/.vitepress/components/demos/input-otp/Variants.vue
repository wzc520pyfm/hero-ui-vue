<script setup lang="ts">
import { Input, InputOTP, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-6">
      <div class="flex flex-col gap-2">
        <Label>
          Primary variant
        </Label>
        <InputOTP :max-length="6" variant="primary">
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
      <div class="flex flex-col gap-2">
        <Label>
          Secondary variant
        </Label>
        <InputOTP :max-length="6" variant="secondary">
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
    </div>
</template>
