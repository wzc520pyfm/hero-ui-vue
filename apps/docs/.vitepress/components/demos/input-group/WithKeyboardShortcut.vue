<script setup lang="ts">
import { Input, InputGroup, Kbd, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField aria-label="Command" class="w-full max-w-[280px]" name="command">
      <InputGroup>
        <InputGroup.Input class="w-full max-w-[280px]" placeholder="Command" />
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
