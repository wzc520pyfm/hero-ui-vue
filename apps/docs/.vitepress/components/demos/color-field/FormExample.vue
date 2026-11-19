<script setup lang="ts">
import { ref } from "vue";
import { Button, ColorField, ColorSwatch, Description, Form, Label, type Color } from "@hero-ui-vue/vue";

const value = ref<Color | null>(null);
const isSubmitting = ref(false);

function handleSubmit(event: Event) {
  event.preventDefault();
  if (!value.value) return;
  isSubmitting.value = true;
  const submitted = value.value.toString("hex");
  window.setTimeout(() => {
    console.log("Color submitted:", { color: submitted });
    value.value = null;
    isSubmitting.value = false;
  }, 1500);
}
</script>
<template>
  <Form class="flex w-[280px] flex-col gap-4" @submit="handleSubmit">
    <ColorField full-width is-required class="w-full" name="brand-color" v-model="value">
      <Label>Brand Color</Label>
      <ColorField.Group>
        <ColorField.Prefix>
          <ColorSwatch :color="value ?? undefined" size="xs" />
        </ColorField.Prefix>
        <ColorField.Input placeholder="#000000" />
      </ColorField.Group>
      <Description>Choose your brand's primary color</Description>
    </ColorField>
    <Button class="w-full" :is-disabled="!value" :is-pending="isSubmitting" type="submit" variant="primary">
      {{ isSubmitting ? "Saving..." : "Save Color" }}
    </Button>
  </Form>
</template>
