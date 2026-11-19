<script setup lang="ts">
import { Button, Card, CloseButton } from "@hero-ui-vue/vue";
</script>
<template>
  <Card class="w-full items-stretch md:flex-row">
    <div class="relative h-[140px] w-full shrink-0 overflow-hidden rounded-2xl sm:h-[120px] sm:w-[120px]">
      <img alt="樱桃" class="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover select-none" loading="lazy" src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/cherries.jpeg" />
    </div>
    <div class="flex flex-1 flex-col gap-3">
      <Card.Header class="gap-1">
        <Card.Title class="pe-8">成为 ACME 创作者！</Card.Title>
        <Card.Description>
          Lorem ipsum dolor sit amet consectetur. Sed arcu donec id aliquam dolor sed amet faucibus etiam.
        </Card.Description>
        <CloseButton aria-label="关闭横幅" class="absolute end-3 top-3" />
      </Card.Header>
      <Card.Footer class="mt-auto flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex flex-col">
          <span class="text-sm font-medium text-foreground">仅剩 10 个名额</span>
          <span class="text-xs text-muted">报名截止：10 月 10 日</span>
        </div>
        <Button class="w-full sm:w-auto">立即申请</Button>
      </Card.Footer>
    </div>
  </Card>
</template>
