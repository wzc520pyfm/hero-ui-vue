<script setup lang="ts">
import { Button, Drawer, Form, Input, Label, TextField, useOverlayState } from "@hero-ui-vue/vue";

const state = useOverlayState();
function handleSubmit(event: Event) {
  event.preventDefault();
  state.close();
}
</script>
<template>
  <Drawer :state="state">
    <Button variant="secondary">编辑资料</Button>
    <Drawer.Backdrop>
      <Drawer.Content placement="right">
        <Drawer.Dialog>
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading>编辑资料</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
            <Form class="flex flex-col gap-4" id="profile-form" @submit="handleSubmit">
              <TextField class="w-full" name="name" type="text">
                <Label>姓名</Label>
                <Input placeholder="输入你的姓名" variant="secondary" />
              </TextField>
              <TextField class="w-full" name="email" type="email">
                <Label>邮箱</Label>
                <Input placeholder="输入你的邮箱" variant="secondary" />
              </TextField>
              <TextField class="w-full" name="bio">
                <Label>简介</Label>
                <Input placeholder="介绍一下你自己" variant="secondary" />
              </TextField>
            </Form>
          </Drawer.Body>
          <Drawer.Footer>
            <Button slot="close" variant="secondary">取消</Button>
            <Button form="profile-form" type="submit">保存更改</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
