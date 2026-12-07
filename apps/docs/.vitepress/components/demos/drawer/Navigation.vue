<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";
import {
  BarsIcon,
  BellIcon,
  EnvelopeIcon,
  GearIcon,
  HouseIcon,
  MagnifierIcon,
  PersonIcon,
} from "../gravity-icons";

const navItems = [
  { icon: HouseIcon, label: "Home" },
  { icon: MagnifierIcon, label: "Search" },
  { icon: BellIcon, label: "Notifications" },
  { icon: EnvelopeIcon, label: "Messages" },
  { icon: PersonIcon, label: "Profile" },
  { icon: GearIcon, label: "Settings" },
];
</script>
<template>
  <Drawer>
    <Button variant="secondary"><BarsIcon />Menu</Button>
    <Drawer.Backdrop>
      <Drawer.Content placement="left">
        <Drawer.Dialog>
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading>Navigation</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
            <nav class="flex flex-col gap-1">
              <button
                v-for="item in navItems"
                :key="item.label"
                class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-default"
                type="button"
              >
                <component :is="item.icon" class="size-5 text-muted" />{{ item.label }}
              </button>
            </nav>
          </Drawer.Body>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
