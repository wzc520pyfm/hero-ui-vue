<script setup lang="ts">
import { computed, ref } from "vue";
import { Description, ErrorMessage, Input, Label, TextField } from "@hero-ui-vue/vue";

const value = ref("");
const isInvalid = computed(() => value.value.length === 0);
</script>
<template>
  <TextField class="w-64" :is-invalid="isInvalid">
    <Label>Required nickname</Label>
    <Input v-model="value" placeholder="Enter a nickname" />
    <Description>This field is required</Description>
    <ErrorMessage v-if="isInvalid" class="text-danger font-medium">Please enter a nickname</ErrorMessage>
  </TextField>
</template>
