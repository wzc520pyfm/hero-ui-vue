<script setup lang="ts">
import { Accordion } from "@hero-ui-vue/vue";
import { ChevronDown } from "../../icons";

const items = [
  {
    title: "Set Up Notifications",
    subtitle: "Receive account activity updates",
    content: "Stay informed about your account activity with real-time notifications.",
    iconUrl: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/3dicons/bell-small.png",
  },
  {
    title: "Set up Browser Extension",
    subtitle: "Connect your browser to your account",
    content: "Enhance your browsing experience by installing our official browser extension",
    iconUrl: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/3dicons/compass-small.png",
  },
  {
    title: "Mint Collectible",
    subtitle: "Create your first collectible",
    content: "Begin your journey into the world of digital collectibles by creating your first NFT. ",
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
