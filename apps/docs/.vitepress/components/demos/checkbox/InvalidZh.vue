<script setup lang="ts">
import { Checkbox, FieldError } from "@hero-ui-vue/vue";
</script>
<template>
    <Checkbox is-invalid is-required name="agreement">
      <Checkbox.Content>
        <Checkbox.Control>
          <Checkbox.Indicator />
        </Checkbox.Control>
        我同意条款
      </Checkbox.Content>
      <FieldError>
        您必须接受条款才能继续
      </FieldError>
    </Checkbox>
</template>
