<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, FieldError, Input, Label, TextArea, TextField } from "@hero-ui-vue/vue";

const username = ref("");
const bio = ref("");
const isUsernameInvalid = computed(() => username.value.length > 0 && username.value.length < 3);
const isBioInvalid = computed(() => bio.value.length > 0 && bio.value.length < 20);
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <TextField v-model="username" is-required :is-invalid="isUsernameInvalid" name="username">
        <Label>
          Username
        </Label>
        <Input placeholder="jane_doe" />
        <FieldError v-if="isUsernameInvalid">
          Username must be at least 3 characters.
        </FieldError>
        <Description v-else>
          Choose a unique username for your profile.
        </Description>
      </TextField>
      <TextField v-model="bio" is-required :is-invalid="isBioInvalid" name="bio">
        <Label>
          Bio
        </Label>
        <TextArea placeholder="Tell us about yourself..." />
        <FieldError v-if="isBioInvalid">
          Bio must contain at least 20 characters.
        </FieldError>
        <Description v-else>
          Minimum 20 characters (
          {{ bio.length }}
          /20).
        </Description>
      </TextField>
    </div>
</template>
