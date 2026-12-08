<script setup lang="ts">
import { Avatar, AvatarGroup } from "@hero-ui-vue/vue";
import { initials, users } from "../../data/avatars";
</script>

<template>
  <AvatarGroup is-grid :max="5">
    <Avatar v-for="user in users" :key="user.id">
      <Avatar.Image :alt="user.name" :src="user.image" />
      <Avatar.Fallback>{{ initials(user.name) }}</Avatar.Fallback>
    </Avatar>
  </AvatarGroup>
</template>
