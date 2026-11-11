<script setup lang="ts">
import { Description, Label, TextArea, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField class="w-full max-w-64" name="message">
      <Label>
        Message
      </Label>
      <TextArea placeholder="Write your message here..." :rows="4" />
      <Description>
        Maximum 500 characters
      </Description>
    </TextField>
</template>
