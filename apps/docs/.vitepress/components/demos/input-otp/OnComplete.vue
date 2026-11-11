<script setup lang="ts">
import { ref } from "vue";
import { Button, Form, InputOTP, Label, Spinner } from "@hero-ui-vue/vue";

const value = ref("");
const isComplete = ref(false);
const isSubmitting = ref(false);
const handleComplete = (code: string) => {
  isComplete.value = true;
  console.log("Code complete:", code);
};
const handleSubmit = (e: Event) => {
  e.preventDefault();
  isSubmitting.value = true;
  setTimeout(() => {
    isSubmitting.value = false;
    value.value = "";
    isComplete.value = false;
  }, 2000);
};
</script>
<template>
    <Form class="flex w-[280px] flex-col gap-2" @submit="handleSubmit">
      <Label>
        Verify account
      </Label>
      <InputOTP v-model="value" :max-length="6" @complete="handleComplete">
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
      <Button class="mt-2 w-full" :is-disabled="!isComplete" :is-pending="isSubmitting" type="submit" variant="primary">
        <template v-if="isSubmitting">
          <Spinner color="current" size="sm" />
          Verifying...
        </template>
        <template v-else>Verify Code</template>
      </Button>
    </Form>
</template>
