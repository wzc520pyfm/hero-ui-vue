<script setup lang="ts">
import { Input, InputGroup, Kbd, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField aria-label="命令" class="w-full max-w-[280px]" name="command">
      <InputGroup>
        <InputGroup.Input class="w-full max-w-[280px]" placeholder="命令" />
        <InputGroup.Suffix class="pe-2">
          <Kbd>
            <Kbd.Abbr key-value="command" />
            <Kbd.Content>
              K
            </Kbd.Content>
          </Kbd>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
</template>
