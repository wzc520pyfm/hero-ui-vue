<script setup lang="ts">
import { Button, Drawer, Link } from "@hero-ui-vue/vue";
const items = [
  { href: "/vue/components/modal", label: "Modal" },
  { href: "/vue/components/sheet", label: "Sheet" },
  { href: "/vue/components/alert-dialog", label: "AlertDialog" },
  { href: "/vue/getting-started/quick-start", label: "Quick Start" },
];
</script>
<template>
  <Drawer>
    <Button variant="secondary">Open navigation</Button>
    <Drawer.Backdrop>
      <Drawer.Content placement="left">
        <Drawer.Dialog>
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading>Navigation</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body class="flex flex-col gap-2">
            <Link v-for="item in items" :key="item.href" :href="item.href">{{ item.label }}</Link>
          </Drawer.Body>
          <Drawer.Footer>
            <Button class="w-full" slot="close">Close</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
