<script setup lang="ts">
import { ref } from "vue";
import { Button, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Eye, EyeSlash } from "../../icons";

const isVisible = ref(false);
</script>
<template>
    <TextField class="w-full max-w-[280px]" name="password">
      <Label>
        Password
      </Label>
      <InputGroup>
        <InputGroup.Input class="w-full max-w-[280px]" :type="isVisible ? 'text' : 'password'" :value="isVisible ? '87$2h.3diua' : '••••••••'" />
        <InputGroup.Suffix class="pe-0">
          <Button is-icon-only :aria-label="isVisible ? 'Hide password' : 'Show password'" size="sm" variant="ghost" @press="() => (isVisible = !isVisible)">
            <Eye v-if="isVisible" class="size-4" />
            <EyeSlash v-else class="size-4" />
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
</template>
