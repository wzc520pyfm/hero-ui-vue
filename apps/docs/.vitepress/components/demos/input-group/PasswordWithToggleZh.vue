<script setup lang="ts">
import { ref } from "vue";
import { Button, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Eye, EyeSlash } from "../../icons";

const isVisible = ref(false);
</script>
<template>
    <TextField class="w-full max-w-[280px]" name="password">
      <Label>
        密码
      </Label>
      <InputGroup>
        <InputGroup.Input class="w-full max-w-[280px]" :type="isVisible ? 'text' : 'password'" :value="isVisible ? '87$2h.3diua' : '••••••••'" />
        <InputGroup.Suffix class="pe-0">
          <Button is-icon-only :aria-label="isVisible ? '隐藏密码' : '显示密码'" size="sm" variant="ghost" @press="() => (isVisible = !isVisible)">
            <Eye v-if="isVisible" class="size-4" />
            <EyeSlash v-else class="size-4" />
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
</template>
