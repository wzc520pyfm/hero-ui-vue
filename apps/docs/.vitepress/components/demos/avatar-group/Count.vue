<script setup lang="ts">
import { Avatar, AvatarGroup } from "@hero-ui-vue/vue";
import { initials, users } from "../../data/avatars";
</script>

<template>
  <AvatarGroup size="sm">
    <Avatar v-for="user in users.slice(0, 3)" :key="user.id">
      <Avatar.Image :alt="user.name" :src="user.image" />
      <Avatar.Fallback>{{ initials(user.name) }}</Avatar.Fallback>
    </Avatar>
    <AvatarGroup.Count>+{{ 12 - 3 }}</AvatarGroup.Count>
  </AvatarGroup>
</template>
