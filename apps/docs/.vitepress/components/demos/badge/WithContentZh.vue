<script setup lang="ts">
import { Avatar, Badge } from "@hero-ui-vue/vue";
import { BellIcon } from "../gravity-icons";

const AVATAR_URL = "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg";
</script>
<template>
  <div class="flex items-center gap-6">
    <Badge.Anchor>
      <Avatar>
        <Avatar.Image alt="头像" :src="AVATAR_URL" />
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
      <Badge color="danger" size="sm">5</Badge>
    </Badge.Anchor>

    <Badge.Anchor>
      <Avatar>
        <Avatar.Image alt="头像" :src="AVATAR_URL" />
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
      <Badge color="danger" size="sm">新</Badge>
    </Badge.Anchor>

    <Badge.Anchor>
      <Avatar>
        <Avatar.Image alt="头像" :src="AVATAR_URL" />
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
      <Badge color="danger" size="sm">99+</Badge>
    </Badge.Anchor>

    <Badge.Anchor>
      <Avatar>
        <Avatar.Image alt="头像" :src="AVATAR_URL" />
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
      <Badge color="accent" size="sm">
        <BellIcon class="size-2.5" />
      </Badge>
    </Badge.Anchor>
  </div>
</template>
