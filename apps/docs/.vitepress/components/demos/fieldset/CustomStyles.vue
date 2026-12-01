<script setup lang="ts">
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@hero-ui-vue/vue";
import { FloppyDisk } from "../../icons";

const shell =
  "rounded-xl border border-border/70 bg-linear-to-b from-neutral-50/90 to-white p-4 ring-1 ring-black/5 dark:from-neutral-900/80 dark:to-neutral-900 dark:ring-white/10";

const field =
  "rounded-xl border border-border/80 bg-surface shadow-sm ring-1 ring-black/5 transition-[box-shadow,border-color] focus-visible:ring-2 focus-visible:ring-neutral-400/25 dark:ring-white/10 dark:focus-visible:ring-neutral-500/30";

function validateName(value: string) {
  if (value.length < 3) {
    return "Name must be at least 3 characters";
  }
  return null;
}

function validateBio(value: string) {
  if (value.length < 10) {
    return "Bio must be at least 10 characters";
  }
  return null;
}

function onSubmit(event: Event) {
  event.preventDefault();
  alert("Form submitted successfully!");
}
</script>
<template>
  <Form class="w-full max-w-96" @submit="onSubmit">
    <Fieldset :class="shell">
      <Fieldset.Legend class="font-medium text-neutral-800 dark:text-neutral-100">
        Profile Settings
      </Fieldset.Legend>
      <Description class="text-neutral-600 dark:text-neutral-400">
        Update your profile information.
      </Description>
      <FieldGroup>
        <TextField is-required name="name" :validate="validateName">
          <Label>Name</Label>
          <Input :class="field" placeholder="John Doe" />
          <FieldError />
        </TextField>
        <TextField is-required name="email" type="email">
          <Label>Email</Label>
          <Input :class="field" placeholder="john@example.com" />
          <FieldError />
        </TextField>
        <TextField is-required name="bio" :validate="validateBio">
          <Label>Bio</Label>
          <TextArea :class="field" placeholder="Tell us about yourself..." />
          <Description>Minimum 10 characters</Description>
          <FieldError />
        </TextField>
      </FieldGroup>
      <Fieldset.Actions>
        <Button type="submit">
          <FloppyDisk />
          Save changes
        </Button>
        <Button type="reset" variant="secondary">Cancel</Button>
      </Fieldset.Actions>
    </Fieldset>
  </Form>
</template>
