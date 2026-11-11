<script setup lang="ts">
import { ref } from "vue";
import { Button, Description, Form, Input, InputOTP, Label } from "@hero-ui-vue/vue";

const value = ref("");
const isInvalid = ref(false);
const onSubmit = (e: Event) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const code = formData.get("code");
  if (code !== "123456") {
    isInvalid.value = true;
    return;
  }
  isInvalid.value = false;
  value.value = "";
  alert("Code verified successfully!");
};
const handleChange = (val: string) => {
  value.value = val;
  isInvalid.value = false;
};
</script>
<template>
    <div class="flex w-[280px] flex-col gap-2">
      <Form class="flex flex-col gap-2" @submit="onSubmit">
        <Label>
          Verify account
        </Label>
        <Description>
          Hint: The code is 123456
        </Description>
        <InputOTP v-model="value" :aria-describedby="isInvalid ? 'code-error' : undefined" :is-invalid="isInvalid" :max-length="6" name="code">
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
        <span class="field-error" :data-visible="isInvalid" id="code-error">
          Invalid code. Please try again.
        </span>
        <Button :is-disabled="value.length !== 6" type="submit">
          Submit
        </Button>
      </Form>
    </div>
</template>
