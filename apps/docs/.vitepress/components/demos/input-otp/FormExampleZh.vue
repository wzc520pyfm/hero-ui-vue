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
    error.value = "请输入全部 6 位数字";
    return;
  }
  isSubmitting.value = true;
  setTimeout(() => {
    if (value.value === "123456") {
      console.log("Code verified successfully!");
      value.value = "";
    } else {
      error.value = "验证码无效，请重试。";
    }
    isSubmitting.value = false;
  }, 1500);
};
</script>
<template>
    <Form class="flex w-[280px] flex-col gap-4" @submit="handleSubmit">
      <div class="flex flex-col gap-2">
        <Label>
          双重身份验证
        </Label>
        <Description>
          请输入身份验证器应用中的 6 位验证码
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
          验证中…
        </template>
        <template v-else>验证</template>
      </Button>
      <div class="flex items-center justify-center gap-1">
        <p class="text-sm text-muted">
          遇到问题？
        </p>
        <Link class="text-sm text-foreground underline" href="#">
          使用备用码
        </Link>
      </div>
    </Form>
</template>
