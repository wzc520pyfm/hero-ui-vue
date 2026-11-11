<script setup lang="ts">
import { Button, Input, Label, Sheet, TextField } from "@hero-ui-vue/vue";
</script>
<template>
  <Sheet>
    <Sheet.Trigger>
      <Button variant="secondary">Open form</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Heading>Profile</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body class="flex flex-col gap-4">
            <TextField class="w-full" name="name" variant="secondary">
              <Label>Name</Label>
              <Input placeholder="Your name" />
            </TextField>
            <TextField class="w-full" name="email" variant="secondary">
              <Label>Email</Label>
              <Input placeholder="name@example.com" />
            </TextField>
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close>
              <Button variant="secondary">Cancel</Button>
            </Sheet.Close>
            <Sheet.Close>
              <Button>Save</Button>
            </Sheet.Close>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
