<script setup lang="ts">
import { Description, Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <TextField is-disabled class="w-full max-w-64" name="accountId" value="USR-12345">
      <Label>
        Account ID
      </Label>
      <Input placeholder="Auto-generated" />
      <Description>
        This field cannot be edited
      </Description>
    </TextField>
</template>
