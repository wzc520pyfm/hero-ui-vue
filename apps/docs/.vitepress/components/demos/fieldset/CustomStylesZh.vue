<script setup lang="ts">
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@hero-ui-vue/vue";
import { FloppyDisk } from "../../icons";

const shell =
  "rounded-xl border border-border/70 bg-linear-to-b from-neutral-50/90 to-white p-4 ring-1 ring-black/5 dark:from-neutral-900/80 dark:to-neutral-900 dark:ring-white/10";

const field =
  "rounded-xl border border-border/80 bg-surface shadow-sm ring-1 ring-black/5 transition-[box-shadow,border-color] focus-visible:ring-2 focus-visible:ring-neutral-400/25 dark:ring-white/10 dark:focus-visible:ring-neutral-500/30";

function validateName(value: string) {
  if (value.length < 3) {
    return "姓名至少需要 3 个字符";
  }
  return null;
}

function validateBio(value: string) {
  if (value.length < 10) {
    return "简介至少需要 10 个字符";
  }
  return null;
}

function onSubmit(event: Event) {
  event.preventDefault();
  alert("表单提交成功！");
}
</script>
<template>
  <Form class="w-full max-w-96" @submit="onSubmit">
    <Fieldset :class="shell">
      <Fieldset.Legend class="font-medium text-neutral-800 dark:text-neutral-100">
        个人资料设置
      </Fieldset.Legend>
      <Description class="text-neutral-600 dark:text-neutral-400">
        更新你的个人资料信息。
      </Description>
      <FieldGroup>
        <TextField is-required name="name" :validate="validateName">
          <Label>姓名</Label>
          <Input :class="field" placeholder="John Doe" />
          <FieldError />
        </TextField>
        <TextField is-required name="email" type="email">
          <Label>邮箱</Label>
          <Input :class="field" placeholder="john@example.com" />
          <FieldError />
        </TextField>
        <TextField is-required name="bio" :validate="validateBio">
          <Label>简介</Label>
          <TextArea :class="field" placeholder="介绍一下你自己…" />
          <Description>至少 10 个字符</Description>
          <FieldError />
        </TextField>
      </FieldGroup>
      <Fieldset.Actions>
        <Button type="submit">
          <FloppyDisk />
          保存更改
        </Button>
        <Button type="reset" variant="secondary">取消</Button>
      </Fieldset.Actions>
    </Fieldset>
  </Form>
</template>
