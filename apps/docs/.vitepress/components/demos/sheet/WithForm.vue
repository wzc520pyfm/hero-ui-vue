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
      <Button variant="secondary">Edit Profile</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content class="w-[400px]">
        <Sheet.Dialog>
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Heading>Edit Profile</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>
            <Form class="flex flex-col gap-4" id="profile-form" @submit="handleSubmit">
              <TextField class="w-full" name="name" type="text">
                <Label>Name</Label>
                <Input placeholder="Enter your name" variant="secondary" />
              </TextField>
              <TextField class="w-full" name="email" type="email">
                <Label>Email</Label>
                <Input placeholder="Enter your email" variant="secondary" />
              </TextField>
              <TextField class="w-full" name="bio">
                <Label>Bio</Label>
                <Input placeholder="Tell us about yourself" variant="secondary" />
              </TextField>
            </Form>
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close>
              <Button variant="secondary">Cancel</Button>
            </Sheet.Close>
            <Button form="profile-form" type="submit">Save Changes</Button>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
