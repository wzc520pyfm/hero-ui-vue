<script setup lang="ts">
import { Avatar, AvatarGroup } from "@hero-ui-vue/vue";
import { initials, users } from "../../data/avatars";
</script>

<template>
  <div class="flex flex-col gap-4">
    <AvatarGroup v-for="size in ['sm', 'md', 'lg'] as const" :key="size" :size="size">
      <Avatar v-for="user in users.slice(0, 4)" :key="user.id">
        <Avatar.Image :alt="user.name" :src="user.image" />
        <Avatar.Fallback>{{ initials(user.name) }}</Avatar.Fallback>
      </Avatar>
    </AvatarGroup>
  </div>
</template>
