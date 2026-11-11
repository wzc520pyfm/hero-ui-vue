<script setup lang="ts">
import { ref } from "vue";
import { Description, InputOTP, Label } from "@hero-ui-vue/vue";

const value = ref("");
</script>
<template>
    <div class="flex w-[280px] flex-col gap-2">
      <Label>
        Verify account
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
        Value: 
        {{ value }}
         (
        {{ value.length }}
        /6) •
        {{ " " }}
        <button class="font-medium text-foreground underline" @click="() => (value = '')">
          Clear
        </button>
        </template>
        <template v-else>Enter a 6-digit code</template>
      </Description>
    </div>
</template>
