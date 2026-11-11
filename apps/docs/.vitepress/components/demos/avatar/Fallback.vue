<script setup lang="ts">
import { Avatar } from "@hero-ui-vue/vue";
import { Person } from "../../icons";
</script>
<template>
  <div class="flex items-center gap-4">
    <Avatar><Avatar.Fallback>JD</Avatar.Fallback></Avatar>
    <Avatar>
      <Avatar.Fallback><Person /></Avatar.Fallback>
    </Avatar>
    <Avatar>
      <Avatar.Image alt="Delayed Avatar" src="https://invalid-url-to-show-fallback.com/image.jpg" />
      <Avatar.Fallback :delay-ms="600">NA</Avatar.Fallback>
    </Avatar>
    <Avatar>
      <Avatar.Fallback class="border-none bg-gradient-to-br from-pink-500 to-purple-500 text-white">GB</Avatar.Fallback>
    </Avatar>
  </div>
</template>
