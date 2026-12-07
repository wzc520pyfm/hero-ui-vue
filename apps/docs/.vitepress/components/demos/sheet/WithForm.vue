<script setup lang="ts">
import { Button, Input, Label, Sheet, TextField } from "@hero-ui-vue/vue";
</script>
<template>
  <Sheet placement="right">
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
            <form class="flex flex-col gap-4">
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
            </form>
          </Sheet.Body>
          <Sheet.Footer>
            <Sheet.Close>
              <Button variant="secondary">Cancel</Button>
            </Sheet.Close>
            <Sheet.Close>
              <Button variant="secondary">Save Changes</Button>
            </Sheet.Close>
          </Sheet.Footer>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
