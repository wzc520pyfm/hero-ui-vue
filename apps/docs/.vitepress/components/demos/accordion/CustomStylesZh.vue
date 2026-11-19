<script setup lang="ts">
import { Accordion } from "@hero-ui-vue/vue";
import { ChevronDown } from "../../icons";

const items = [
  {
    title: "开启通知",
    subtitle: "接收账户活动更新",
    content: "通过实时通知及时了解账户动态。",
    iconUrl: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/3dicons/bell-small.png",
  },
  {
    title: "安装浏览器扩展",
    subtitle: "将浏览器连接到你的账户",
    content: "安装我们的官方浏览器扩展，获得更顺畅的浏览体验。",
    iconUrl: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/3dicons/compass-small.png",
  },
  {
    title: "铸造收藏品",
    subtitle: "创建你的第一件收藏品",
    content: "创建你的第一件数字藏品，开启数字收藏之旅。",
    iconUrl: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/3dicons/mint-collective-small.png",
  },
];
</script>
<template>
  <Accordion class="bg-surface-1/10 w-full max-w-md rounded-2xl" variant="surface">
    <Accordion.Item
      v-for="(item, index) in items"
      :key="index"
      class="group/item first:**:data-[slot=accordion-trigger]:rounded-t-2xl last:[&:not(:has([data-slot=accordion-trigger][aria-expanded='true']))_[data-slot=accordion-trigger]]:rounded-b-2xl"
    >
      <Accordion.Heading>
        <Accordion.Trigger class="group flex items-center gap-2 transition-none hover:bg-surface">
          <img
            v-if="item.iconUrl"
            :alt="item.title"
            class="h-11 w-11 transition-[scale,rotate] duration-300 ease-out group-hover/item:scale-120 group-hover/item:-rotate-10 group-hover/item:drop-shadow-lg"
            :src="item.iconUrl"
          />
          <div class="flex flex-col gap-0">
            <span class="leading-5 font-medium">{{ item.title }}</span>
            <span class="leading-6 font-normal text-muted/80">{{ item.subtitle }}</span>
          </div>
          <Accordion.Indicator class="text-muted/50 [&>svg]:size-4">
            <ChevronDown />
          </Accordion.Indicator>
        </Accordion.Trigger>
      </Accordion.Heading>
      <Accordion.Panel>
        <Accordion.Body class="text-muted/80">{{ item.content }}</Accordion.Body>
      </Accordion.Panel>
    </Accordion.Item>
  </Accordion>
</template>
