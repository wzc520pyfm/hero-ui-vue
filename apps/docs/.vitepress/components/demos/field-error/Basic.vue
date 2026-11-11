<script setup lang="ts">
import { computed, ref } from "vue";
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";

const value = ref("jr");
const isInvalid = computed(() => value.value.length > 0 && value.value.length < 3);
</script>
<template>
    <TextField class="w-64" :is-invalid="isInvalid">
      <Label for="username">
        Username
      </Label>
      <Input v-model="value" id="username" placeholder="Enter username" />
      <FieldError>
        Username must be at least 3 characters
      </FieldError>
    </TextField>
</template>
