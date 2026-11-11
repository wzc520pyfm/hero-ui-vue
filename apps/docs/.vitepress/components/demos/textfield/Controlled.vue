<script setup lang="ts">
import { ref } from "vue";
import { Description, Input, Label, TextArea, TextField } from "@hero-ui-vue/vue";

const name = ref("");
const bio = ref("");
</script>
<template>
    <div class="flex w-full max-w-64 flex-col gap-4">
      <TextField v-model="name" name="name">
        <Label>
          Display name
        </Label>
        <Input placeholder="Jane" />
        <Description>
          Characters: 
          {{ name.length }}
        </Description>
      </TextField>
      <TextField v-model="bio" name="bio">
        <Label>
          Bio
        </Label>
        <TextArea placeholder="Tell us about yourself..." />
        <Description>
          Characters: 
          {{ bio.length }}
           / 200
        </Description>
      </TextField>
    </div>
</template>
