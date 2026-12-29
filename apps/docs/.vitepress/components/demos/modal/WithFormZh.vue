<script setup lang="ts">
import { Button, Form, Input, Label, Modal, Surface, TextField, useOverlayState } from "@hero-ui-vue/vue";
import { EnvelopeIcon } from "../gravity-icons";

const state = useOverlayState();
function handleSubmit(event: Event) {
  event.preventDefault();
  state.close();
}
</script>
<template>
  <Modal :state="state">
    <Button variant="secondary">打开联系表单</Button>
    <Modal.Backdrop>
      <Modal.Container placement="auto">
        <Modal.Dialog class="sm:max-w-md">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Icon class="bg-accent-soft text-accent-soft-foreground">
              <EnvelopeIcon class="size-5" />
            </Modal.Icon>
            <Modal.Heading>联系我们</Modal.Heading>
            <p class="mt-1.5 text-sm leading-5 text-muted">填写下方表单，我们会尽快回复。在移动端弹出键盘时，模态框会自动适配。</p>
          </Modal.Header>
          <Modal.Body class="p-6">
            <Surface variant="default">
              <Form class="flex flex-col gap-4" id="contact-form" @submit="handleSubmit">
                <TextField class="w-full" name="name" type="text">
                  <Label>姓名</Label>
                  <Input placeholder="输入你的姓名" />
                </TextField>
                <TextField class="w-full" name="email" type="email">
                  <Label>邮箱</Label>
                  <Input placeholder="输入你的邮箱" />
                </TextField>
                <TextField class="w-full" name="phone" type="tel">
                  <Label>电话</Label>
                  <Input placeholder="输入你的电话号码" />
                </TextField>
                <TextField class="w-full" name="company">
                  <Label>公司</Label>
                  <Input placeholder="输入公司名称" />
                </TextField>
                <TextField class="w-full" name="message">
                  <Label>留言</Label>
                  <Input placeholder="输入留言内容" />
                </TextField>
              </Form>
            </Surface>
          </Modal.Body>
          <Modal.Footer>
            <Button slot="close" variant="secondary">取消</Button>
            <Button form="contact-form" type="submit">发送消息</Button>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
</template>
