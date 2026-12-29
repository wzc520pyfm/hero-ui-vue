<script setup lang="ts">
import { Button, Form, Input, Label, Sheet, TextField, useOverlayState } from "@hero-ui-vue/vue";

const state = useOverlayState();
function handleSubmit(event: Event) {
  event.preventDefault();
  state.close();
}
</script>
<template>
  <Sheet :is-open="state.isOpen" placement="right" @open-change="state.setOpen">
    <Sheet.Trigger>
      <Button variant="secondary">编辑个人资料</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content class="w-[400px]">
        <Sheet.Dialog>
          <Sheet.CloseTrigger aria-label="关闭面板" />
          <Sheet.Header>
            <Sheet.Heading>编辑个人资料</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>
            <Form class="flex flex-col gap-4" id="profile-form" @submit="handleSubmit">
              <TextField class="w-full" name="name" type="text">
                <Label>姓名</Label>
                <Input placeholder="输入姓名" variant="secondary" />
              </TextField>
              <TextField class="w-full" name="email" type="email">
                <Label>邮箱</Label>
                <Input placeholder="输入邮箱" variant="secondary" />
              </TextField>
              <TextField class="w-full" name="bio">
                <Label>个人简介</Label>
                <Input placeholder="介绍一下自己" variant="secondary" />
              </TextField>
            </Form>
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close>
              <Button variant="secondary">取消</Button>
            </Sheet.Close>
            <Button form="profile-form" type="submit">保存更改</Button>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
