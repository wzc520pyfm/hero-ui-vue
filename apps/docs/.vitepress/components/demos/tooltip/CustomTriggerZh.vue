<script setup lang="ts">
import { Avatar, Chip, Tooltip } from "@hero-ui-vue/vue";
import { CircleCheckFillIcon, CircleQuestionIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex items-center gap-6">
    <Tooltip :delay="0">
      <Tooltip.Trigger aria-label="用户头像">
        <Avatar size="sm">
          <Avatar.Image alt="Jane Doe" src="https://img.heroui.chat/image/avatar?w=400&h=400&u=4" />
          <Avatar.Fallback>JD</Avatar.Fallback>
        </Avatar>
      </Tooltip.Trigger>
      <Tooltip.Content show-arrow>
        <Tooltip.Arrow />
        <div class="flex flex-col gap-0 py-1">
          <p class="font-semibold">Jane Doe</p>
          <p class="text-xs text-muted">jane@example.com</p>
        </div>
      </Tooltip.Content>
    </Tooltip>
    <Tooltip :delay="0">
      <Tooltip.Trigger aria-label="状态标签">
        <Chip color="success">
          <CircleCheckFillIcon class="size-3" />
          <Chip.Label>活跃</Chip.Label>
        </Chip>
      </Tooltip.Trigger>
      <Tooltip.Content class="flex items-center gap-1.5">
        <span class="relative flex size-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
          <span class="relative inline-flex size-2 rounded-full bg-success" />
        </span>
        <p>Jane 当前在线</p>
      </Tooltip.Content>
    </Tooltip>
    <Tooltip :delay="0">
      <Tooltip.Trigger aria-label="信息图标">
        <div class="rounded-full bg-accent-soft p-2">
          <CircleQuestionIcon class="text-accent" />
        </div>
      </Tooltip.Trigger>
      <Tooltip.Content show-arrow>
        <Tooltip.Arrow />
        <div class="max-w-xs px-1 py-1.5">
          <p class="mb-1 font-semibold">帮助信息</p>
          <p class="text-sm text-muted">这是包含有关此功能更详细信息的实用工具提示。</p>
        </div>
      </Tooltip.Content>
    </Tooltip>
  </div>
</template>
