<script setup lang="ts">
import { Button, Description, FieldError, Fieldset, Form, Input, Label, Surface, TextArea, TextField } from "@hero-ui-vue/vue";
import { FloppyDisk } from "../../icons";

const validate1 = value => { if (value.length < 3) { return "Name must be at least 3 characters"; } return null; };
const validate2 = value => { if (value.length < 10) { return "Bio must be at least 10 characters"; } return null; };
const onSubmit = (e: Event) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const data: Record<string, string> = {};
  formData.forEach((value, key) => {
    data[key] = value.toString();
  });
  alert("Form submitted successfully!");
};
</script>
<template>
    <div class="flex items-center justify-center rounded-3xl bg-surface p-6">
      <Surface class="w-full min-w-[380px]">
        <Form @submit="onSubmit">
          <Fieldset class="w-full">
            <Fieldset.Legend>
              Profile Settings
            </Fieldset.Legend>
            <Description>
              Update your profile information.
            </Description>
            <Fieldset.Group>
              <TextField is-required name="name" :validate="validate1">
                <Label>
                  Name
                </Label>
                <Input placeholder="John Doe" variant="secondary" />
                <FieldError />
              </TextField>
              <TextField is-required name="email">
                <Label>
                  Email
                </Label>
                <Input type="email" placeholder="john@example.com" variant="secondary" />
                <FieldError />
              </TextField>
              <TextField is-required name="bio" :validate="validate2">
                <Label>
                  Bio
                </Label>
                <TextArea placeholder="Tell us about yourself..." variant="secondary" />
                <Description>
                  Minimum 10 characters
                </Description>
                <FieldError />
              </TextField>
            </Fieldset.Group>
            <Fieldset.Actions>
              <Button type="submit">
                <FloppyDisk />
                Save changes
              </Button>
              <Button type="reset" variant="tertiary">
                Cancel
              </Button>
            </Fieldset.Actions>
          </Fieldset>
        </Form>
      </Surface>
    </div>
</template>
