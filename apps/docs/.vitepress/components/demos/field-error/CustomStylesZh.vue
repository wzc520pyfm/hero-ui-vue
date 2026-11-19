<script setup lang="ts">
import { computed, ref } from "vue";
import { FieldError, Input, Label, TextField } from "@hero-ui-vue/vue";

const value = ref("jr");
const isInvalid = computed(() => value.value.length > 0 && value.value.length < 3);
</script>
<template>
  <TextField class="w-64" :is-invalid="isInvalid">
    <Label for="handle">用户名</Label>
    <Input v-model="value" class="bg-field font-mono" id="handle" placeholder="至少 3 个字符" />
    <FieldError class="font-medium">用户名至少需要 3 个字符</FieldError>
  </TextField>
</template>
