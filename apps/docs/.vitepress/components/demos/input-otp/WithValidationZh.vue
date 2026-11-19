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
  alert("验证码校验成功！");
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
          验证账户
        </Label>
        <Description>
          提示：验证码为 123456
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
          验证码无效，请重试。
        </span>
        <Button :is-disabled="value.length !== 6" type="submit">
          提交
        </Button>
      </Form>
    </div>
</template>
