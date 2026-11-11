<script setup lang="ts">
import { Checkbox, FieldError } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox is-invalid is-required name="agreement">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        I agree to the terms
      </Checkbox.Content>
      <FieldError>
        You must accept the terms to continue
      </FieldError>
    </Checkbox>
</template>
