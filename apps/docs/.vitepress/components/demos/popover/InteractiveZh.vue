<script setup lang="ts">
import { ref } from "vue";
import { Avatar, Button, Popover } from "@hero-ui-vue/vue";

const isFollowing = ref(false);
</script>
<template>
  <div class="flex items-center gap-6">
    <Popover>
      <Popover.Trigger aria-label="用户资料">
        <div class="flex items-center gap-2">
          <Avatar size="sm">
            <Avatar.Image alt="Sarah Johnson" src="https://img.heroui.chat/image/avatar?w=400&h=400&u=1" />
            <Avatar.Fallback>SJ</Avatar.Fallback>
          </Avatar>
          <div class="flex flex-col">
            <p class="text-sm font-medium">Sarah Johnson</p>
            <p class="text-xs text-muted">@sarahj</p>
          </div>
        </div>
      </Popover.Trigger>
      <Popover.Content class="w-[320px]">
        <Popover.Dialog>
          <Popover.Heading>
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <Avatar size="md">
                  <Avatar.Image alt="Sarah Johnson" src="https://img.heroui.chat/image/avatar?w=400&h=400&u=1" />
                  <Avatar.Fallback>SJ</Avatar.Fallback>
                </Avatar>
                <div>
                  <p class="font-semibold">Sarah Johnson</p>
                  <p class="text-sm text-muted">@sarahj</p>
                </div>
              </div>
              <Button
                class="rounded-full"
                size="sm"
                :variant="isFollowing ? 'tertiary' : 'primary'"
                @press="isFollowing = !isFollowing"
              >{{ isFollowing ? "已关注" : "关注" }}</Button>
            </div>
          </Popover.Heading>
          <p class="mt-3 text-sm text-muted">产品设计师兼创意总监，打造有意义的美好体验。</p>
          <div class="mt-3 flex gap-4">
            <div>
              <span class="font-semibold">892</span>
              <span class="ms-1 text-sm text-muted">关注中</span>
            </div>
            <div>
              <span class="font-semibold">12.5K</span>
              <span class="ms-1 text-sm text-muted">粉丝</span>
            </div>
          </div>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  </div>
</template>
