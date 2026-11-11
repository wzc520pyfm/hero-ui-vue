<script setup lang="ts">
import { ref } from "vue";
import { Button, Description, Form, Input, InputOTP, Label, Link, Spinner } from "@hero-ui-vue/vue";

const value = ref("");
const error = ref("");
const isSubmitting = ref(false);
const handleSubmit = (e: Event) => {
  e.preventDefault();
  error.value = "";
  if (value.value.length !== 6) {
    error.value = "Please enter all 6 digits";
    return;
  }
  isSubmitting.value = true;
  setTimeout(() => {
    if (value.value === "123456") {
      console.log("Code verified successfully!");
      value.value = "";
    } else {
      error.value = "Invalid code. Please try again.";
    }
    isSubmitting.value = false;
  }, 1500);
};
</script>
<template>
    <Form class="flex w-[280px] flex-col gap-4" @submit="handleSubmit">
      <div class="flex flex-col gap-2">
        <Label>
          Two-factor authentication
        </Label>
        <Description>
          Enter the 6-digit code from your authenticator app
        </Description>
        <InputOTP v-model="value" :is-invalid="!!error" :max-length="6">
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
        <span class="field-error" :data-visible="!!error" id="code-error">
          {{ error }}
        </span>
      </div>
      <Button class="w-full" :is-disabled="value.length !== 6" :is-pending="isSubmitting" type="submit" variant="primary">
        <template v-if="isSubmitting">
          <Spinner color="current" size="sm" />
          Verifying...
        </template>
        <template v-else>Verify</template>
      </Button>
      <div class="flex items-center justify-center gap-1">
        <p class="text-sm text-muted">
          Having trouble?
        </p>
        <Link class="text-sm text-foreground underline" href="#">
          Use backup code
        </Link>
      </div>
    </Form>
</template>
