<script setup lang="ts">
import { Button, Description, FieldError, Form, Input, Label, TextField } from "@hero-ui-vue/vue";
import { Check } from "../../icons";

const validate1 = value => { if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) { return "Please enter a valid email address"; } return null; };
const validate2 = value => { if (value.length < 8) { return "Password must be at least 8 characters"; } if (!/[A-Z]/.test(value)) { return "Password must contain at least one uppercase letter"; } if (!/[0-9]/.test(value)) { return "Password must contain at least one number"; } return null; };
const onSubmit = (e: Event) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const data: Record<string, string> = {};
  formData.forEach((value, key) => {
    data[key] = value.toString();
  });
  alert(`Form submitted with: ${JSON.stringify(data, null, 2)}`);
};
</script>
<template>
    <Form class="flex w-96 flex-col gap-4" @submit="onSubmit" data-custom="foo">
      <TextField is-required name="email" :validate="validate1">
        <Label>
          Email
        </Label>
        <Input type="email" placeholder="john@example.com" />
        <FieldError />
      </TextField>
      <TextField is-required name="password" :validate="validate2">
        <Label>
          Password
        </Label>
        <Input type="password" :min-length="8" placeholder="Enter your password" />
        <Description>
          Must be at least 8 characters with 1 uppercase and 1 number
        </Description>
        <FieldError />
      </TextField>
      <div class="flex gap-2">
        <Button type="submit">
          <Check />
          Submit
        </Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </div>
    </Form>
</template>
