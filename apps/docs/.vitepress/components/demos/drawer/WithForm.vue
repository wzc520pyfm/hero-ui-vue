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
    <Button variant="secondary">Edit Profile</Button>
    <Drawer.Backdrop>
      <Drawer.Content placement="right">
        <Drawer.Dialog>
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading>Edit Profile</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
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
          </Drawer.Body>
          <Drawer.Footer>
            <Button slot="close" variant="secondary">Cancel</Button>
            <Button form="profile-form" type="submit">Save Changes</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
