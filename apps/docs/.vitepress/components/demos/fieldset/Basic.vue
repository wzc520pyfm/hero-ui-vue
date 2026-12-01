<script setup lang="ts">
import { Button, Description, FieldError, FieldGroup, Fieldset, Form, Input, Label, TextArea, TextField } from "@hero-ui-vue/vue";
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
    <Form class="w-full max-w-96" @submit="onSubmit">
      <Fieldset>
        <Fieldset.Legend>
          Profile Settings
        </Fieldset.Legend>
        <Description>
          Update your profile information.
        </Description>
        <FieldGroup>
          <TextField is-required name="name" :validate="validate1">
            <Label>
              Name
            </Label>
            <Input placeholder="John Doe" />
            <FieldError />
          </TextField>
          <TextField is-required name="email" type="email">
            <Label>
              Email
            </Label>
            <Input placeholder="john@example.com" />
            <FieldError />
          </TextField>
          <TextField is-required name="bio" :validate="validate2">
            <Label>
              Bio
            </Label>
            <TextArea placeholder="Tell us about yourself..." />
            <Description>
              Minimum 10 characters
            </Description>
            <FieldError />
          </TextField>
        </FieldGroup>
        <Fieldset.Actions>
          <Button type="submit">
            <FloppyDisk />
            Save changes
          </Button>
          <Button type="reset" variant="secondary">
            Cancel
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
</template>
