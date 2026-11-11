<script setup lang="ts">
import { Button, Drawer, Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
  <Drawer>
    <Button variant="secondary">Open form</Button>
    <Drawer.Backdrop>
      <Drawer.Content>
        <Drawer.Dialog>
          <Drawer.Handle />
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading>New message</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body class="flex flex-col gap-4">
            <TextField class="w-full" name="to" variant="secondary">
              <Label>To</Label>
              <Input placeholder="name@example.com" />
            </TextField>
            <TextField class="w-full" name="subject" variant="secondary">
              <Label>Subject</Label>
              <Input placeholder="Subject" />
            </TextField>
            <TextField class="w-full" name="body" variant="secondary">
              <Label>Message</Label>
              <Input placeholder="Write a message..." />
            </TextField>
          </Drawer.Body>
          <Drawer.Footer>
            <Button slot="close" variant="secondary">Cancel</Button>
            <Button slot="close">Send</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
