<script setup lang="ts">
import { Button, Input, Label, Modal, Surface, TextField } from "@hero-ui-vue/vue";
import { Envelope } from "../../icons";
</script>
<template>
  <Modal>
    <Button variant="secondary">打开联系表单</Button>
    <Modal.Backdrop>
      <Modal.Container placement="auto">
        <Modal.Dialog class="sm:max-w-md">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Icon class="bg-accent-soft text-accent-soft-foreground">
              <Envelope class="size-5" />
            </Modal.Icon>
            <Modal.Heading>联系我们</Modal.Heading>
            <p class="mt-1.5 text-sm leading-5 text-muted">
              Fill out the form below and we'll get back to you. The modal adapts automatically
              when the keyboard appears on mobile.
            </p>
          </Modal.Header>
          <Modal.Body class="p-6">
            <Surface variant="default">
              <form class="flex flex-col gap-4">
                <TextField class="w-full" name="name" type="text" variant="secondary">
                  <Label>姓名</Label>
                  <Input placeholder="Enter your name" />
                </TextField>
                <TextField class="w-full" name="email" type="email" variant="secondary">
                  <Label>邮箱</Label>
                  <Input placeholder="Enter your email" />
                </TextField>
                <TextField class="w-full" name="phone" type="tel" variant="secondary">
                  <Label>电话</Label>
                  <Input placeholder="Enter your phone number" />
                </TextField>
                <TextField class="w-full" name="company" variant="secondary">
                  <Label>公司</Label>
                  <Input placeholder="Enter your company name" />
                </TextField>
                <TextField class="w-full" name="message" variant="secondary">
                  <Label>留言</Label>
                  <Input placeholder="Enter your message" />
                </TextField>
              </form>
            </Surface>
          </Modal.Body>
          <Modal.Footer>
            <Button slot="close" variant="secondary">取消</Button>
            <Button slot="close">Send</Button>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
</template>
