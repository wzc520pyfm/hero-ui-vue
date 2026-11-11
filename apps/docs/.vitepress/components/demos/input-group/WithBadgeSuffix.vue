<script setup lang="ts">
import { Chip, Input, InputGroup, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField aria-label="Email address" class="w-full max-w-[280px]" name="email">
      <InputGroup>
        <InputGroup.Input class="w-full max-w-[280px]" placeholder="Email address" />
        <InputGroup.Suffix class="pe-2">
          <Chip color="accent" size="md" variant="soft">
            Pro
          </Chip>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
</template>
