<script setup lang="ts">
import { Avatar, AvatarGroup } from "@hero-ui-vue/vue";
</script>

<template>
  <div class="flex flex-col items-start gap-6">
    <div class="flex flex-col gap-2">
      <p class="text-sm text-muted">clip</p>
      <div class="relative inline-flex rounded-xl p-6">
        <div aria-hidden class="ag-stripes pointer-events-none absolute inset-0 rounded-xl" />
        <div class="relative z-10">
          <AvatarGroup overlap="clip" size="lg">
            <Avatar>
              <Avatar.Image
                alt="John"
                src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"
              />
              <Avatar.Fallback>JD</Avatar.Fallback>
            </Avatar>
            <Avatar>
              <Avatar.Fallback>AB</Avatar.Fallback>
            </Avatar>
            <Avatar>
              <Avatar.Image
                alt="Emily"
                src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg"
              />
              <Avatar.Fallback>EC</Avatar.Fallback>
            </Avatar>
            <Avatar>
              <Avatar.Fallback>SM</Avatar.Fallback>
            </Avatar>
            <AvatarGroup.Count>+2</AvatarGroup.Count>
          </AvatarGroup>
        </div>
      </div>
    </div>
    <div class="flex flex-col gap-2">
      <p class="text-sm text-muted">ring</p>
      <div class="relative inline-flex rounded-xl p-6">
        <div aria-hidden class="ag-stripes pointer-events-none absolute inset-0 rounded-xl" />
        <div class="relative z-10">
          <AvatarGroup overlap="ring" size="lg">
            <Avatar>
              <Avatar.Image
                alt="John"
                src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg"
              />
              <Avatar.Fallback>JD</Avatar.Fallback>
            </Avatar>
            <Avatar>
              <Avatar.Fallback>AB</Avatar.Fallback>
            </Avatar>
            <Avatar>
              <Avatar.Image
                alt="Emily"
                src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg"
              />
              <Avatar.Fallback>EC</Avatar.Fallback>
            </Avatar>
            <Avatar>
              <Avatar.Fallback>SM</Avatar.Fallback>
            </Avatar>
            <AvatarGroup.Count>+2</AvatarGroup.Count>
          </AvatarGroup>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
@keyframes ag-stripes {
  to {
    background-position: 24px 24px;
  }
}

.ag-stripes {
  background-color: color-mix(in oklab, var(--danger) 6%, var(--surface));
  background-image: repeating-linear-gradient(
    -45deg,
    transparent 0 10px,
    color-mix(in oklab, var(--danger) 12%, transparent) 10px 11px,
    transparent 11px 21px,
    color-mix(in oklab, var(--danger) 28%, transparent) 21px 22px
  );
  background-size: 24px 24px;
  animation: ag-stripes 2.8s linear infinite;
}
</style>
