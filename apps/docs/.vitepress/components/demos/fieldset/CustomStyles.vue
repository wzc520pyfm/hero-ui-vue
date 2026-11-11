<script setup lang="ts">
import { Button, Description, FieldError, Fieldset, Form, Input, Label, TextArea, TextField } from "@hero-ui-vue/vue";
import { FloppyDisk } from "../../icons";

const validate1 = value => { if (value.length < 3) { return "Name must be at least 3 characters"; } return null; };
const validate2 = value => { if (value.length < 10) { return "Bio must be at least 10 characters"; } return null; };
const onSubmit = (e: Event) => {
  e.preventDefault();
  alert("Form submitted successfully!");
};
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
        <Fieldset.Group>
          <TextField is-required name="name" :validate="validate1">
            <Label>
              Name
            </Label>
            <Input :class="field" placeholder="John Doe" />
            <FieldError />
          </TextField>
          <TextField is-required name="email">
            <Label>
              Email
            </Label>
            <Input type="email" :class="field" placeholder="john@example.com" />
            <FieldError />
          </TextField>
          <TextField is-required name="bio" :validate="validate2">
            <Label>
              Bio
            </Label>
            <TextArea :class="field" placeholder="Tell us about yourself..." />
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
          <Button type="reset" variant="secondary">
            Cancel
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
</template>
