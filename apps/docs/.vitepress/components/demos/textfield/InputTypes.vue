<script setup lang="ts">
import { Input, Label, TextField } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <TextField name="password">
        <Label>
          Password
        </Label>
        <Input type="password" placeholder="••••••••" />
      </TextField>
      <TextField name="age">
        <Label>
          Age
        </Label>
        <Input type="number" max="150" min="0" placeholder="21" />
      </TextField>
      <TextField name="email">
        <Label>
          Email
        </Label>
        <Input type="email" placeholder="user@example.com" />
      </TextField>
      <TextField name="website">
        <Label>
          Website
        </Label>
        <Input type="url" placeholder="https://example.com" />
      </TextField>
      <TextField name="phone">
        <Label>
          Phone
        </Label>
        <Input type="tel" placeholder="+1 (555) 000-0000" />
      </TextField>
    </div>
</template>
