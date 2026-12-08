<script setup lang="ts">
import { Avatar, AvatarGroup } from "@hero-ui-vue/vue";
import { initials, users } from "../../data/avatars";
</script>

<template>
  <div class="flex flex-col items-center gap-6">
    <div class="flex flex-col items-center gap-2">
      <p class="text-sm text-muted">Small</p>
      <AvatarGroup size="sm">
        <Avatar v-for="user in users.slice(0, 4)" :key="user.id">
          <Avatar.Image :alt="user.name" :src="user.image" />
          <Avatar.Fallback>{{ initials(user.name) }}</Avatar.Fallback>
        </Avatar>
      </AvatarGroup>
    </div>
    <div class="flex flex-col items-center gap-2">
      <p class="text-sm text-muted">Medium (default)</p>
      <AvatarGroup size="md">
        <Avatar v-for="user in users.slice(0, 4)" :key="user.id">
          <Avatar.Image :alt="user.name" :src="user.image" />
          <Avatar.Fallback>{{ initials(user.name) }}</Avatar.Fallback>
        </Avatar>
      </AvatarGroup>
    </div>
    <div class="flex flex-col items-center gap-2">
      <p class="text-sm text-muted">Large</p>
      <AvatarGroup size="lg">
        <Avatar v-for="user in users.slice(0, 4)" :key="user.id">
          <Avatar.Image :alt="user.name" :src="user.image" />
          <Avatar.Fallback>{{ initials(user.name) }}</Avatar.Fallback>
        </Avatar>
      </AvatarGroup>
    </div>
  </div>
</template>
