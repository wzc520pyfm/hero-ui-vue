<script setup lang="ts">
import { Input, InputGroup, Label, TextField } from "@hero-ui-vue/vue";
import { Envelope, Eye } from "../../icons";
</script>
<template>
    <div class="w-[400px] space-y-4">
      <TextField full-width name="email">
        <Label>
          Email address
        </Label>
        <InputGroup full-width>
          <InputGroup.Prefix>
            <Envelope class="size-4 text-muted" />
          </InputGroup.Prefix>
          <InputGroup.Input placeholder="name@email.com" />
        </InputGroup>
      </TextField>
      <TextField full-width name="password">
        <Label>
          Password
        </Label>
        <InputGroup full-width>
          <InputGroup.Input placeholder="Enter password" type="password" />
          <InputGroup.Suffix>
            <Eye class="size-4 text-muted" />
          </InputGroup.Suffix>
        </InputGroup>
      </TextField>
    </div>
</template>
