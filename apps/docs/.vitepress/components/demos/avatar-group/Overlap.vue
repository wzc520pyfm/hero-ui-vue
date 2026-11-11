<script setup lang="ts">
import { Avatar, AvatarGroup } from "@hero-ui-vue/vue";
import { initials, users } from "../../data/avatars";
</script>

<template>
  <div class="flex flex-col gap-4">
    <AvatarGroup overlap="sm">
      <Avatar v-for="user in users" :key="user.id">
        <Avatar.Image :alt="user.name" :src="user.image" />
        <Avatar.Fallback>{{ initials(user.name) }}</Avatar.Fallback>
      </Avatar>
    </AvatarGroup>
    <AvatarGroup overlap="md">
      <Avatar v-for="user in users" :key="user.id">
        <Avatar.Image :alt="user.name" :src="user.image" />
        <Avatar.Fallback>{{ initials(user.name) }}</Avatar.Fallback>
      </Avatar>
    </AvatarGroup>
  </div>
</template>
