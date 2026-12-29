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
    <Button variant="secondary">Open Contact Form</Button>
    <Modal.Backdrop>
      <Modal.Container placement="auto">
        <Modal.Dialog class="sm:max-w-md">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Icon class="bg-accent-soft text-accent-soft-foreground">
              <EnvelopeIcon class="size-5" />
            </Modal.Icon>
            <Modal.Heading>Contact Us</Modal.Heading>
            <p class="mt-1.5 text-sm leading-5 text-muted">Fill out the form below and we'll get back to you. The modal adapts automatically when the keyboard appears on mobile.</p>
          </Modal.Header>
          <Modal.Body class="p-6">
            <Surface variant="default">
              <Form class="flex flex-col gap-4" id="contact-form" @submit="handleSubmit">
                <TextField class="w-full" name="name" type="text" variant="secondary">
                  <Label>Name</Label>
                  <Input placeholder="Enter your name" />
                </TextField>
                <TextField class="w-full" name="email" type="email" variant="secondary">
                  <Label>Email</Label>
                  <Input placeholder="Enter your email" />
                </TextField>
                <TextField class="w-full" name="phone" type="tel" variant="secondary">
                  <Label>Phone</Label>
                  <Input placeholder="Enter your phone number" />
                </TextField>
                <TextField class="w-full" name="company" variant="secondary">
                  <Label>Company</Label>
                  <Input placeholder="Enter your company name" />
                </TextField>
                <TextField class="w-full" name="message" variant="secondary">
                  <Label>Message</Label>
                  <Input placeholder="Enter your message" />
                </TextField>
              </Form>
            </Surface>
          </Modal.Body>
          <Modal.Footer>
            <Button slot="close" variant="secondary">Cancel</Button>
            <Button form="contact-form" type="submit">Send Message</Button>
          </Modal.Footer>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  </Modal>
</template>
