<script setup lang="ts">
import { Button, Card, Form, Input, Label, Link, TextField } from "@hero-ui-vue/vue";

const onSubmit = (e: Event) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget as HTMLFormElement);
  const data: Record<string, string> = {};
  formData.forEach((value, key) => {
    data[key] = value.toString();
  });
  alert("表单提交成功！");
};
</script>
<template>
  <Card class="w-full max-w-md">
    <Card.Header>
      <Card.Title>登录</Card.Title>
      <Card.Description>输入账号信息以访问您的账户</Card.Description>
    </Card.Header>
    <Form @submit="onSubmit">
      <Card.Content>
        <div class="flex flex-col gap-4">
          <TextField name="email" type="email">
            <Label>邮箱</Label>
            <Input placeholder="email@example.com" variant="secondary" />
          </TextField>
          <TextField name="password" type="password">
            <Label>密码</Label>
            <Input placeholder="••••••••" variant="secondary" />
          </TextField>
        </div>
      </Card.Content>
      <Card.Footer class="mt-4 flex flex-col gap-2">
        <Button class="w-full" type="submit">
          登录
        </Button>
        <Link class="text-center text-sm" href="#">
          忘记密码？
        </Link>
      </Card.Footer>
    </Form>
  </Card>
</template>
