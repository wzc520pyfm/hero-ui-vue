<script setup lang="ts">
import { Button, Input, Label, Popover, TextField } from "@hero-ui-vue/vue";
</script>
<template>
  <Popover>
    <Button>Interactive content</Button>
    <Popover.Content class="w-72">
      <Popover.Dialog>
        <Popover.Heading>Edit profile</Popover.Heading>
        <form class="mt-3 flex flex-col gap-3" @submit.prevent>
          <TextField class="w-full" name="name" variant="secondary">
            <Label>Name</Label>
            <Input placeholder="Your name" />
          </TextField>
          <Button slot="close" size="sm">Save</Button>
        </form>
      </Popover.Dialog>
    </Popover.Content>
  </Popover>
</template>
