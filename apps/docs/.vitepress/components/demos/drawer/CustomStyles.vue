<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";
</script>
<template>
  <Drawer>
    <Button variant="secondary">Custom styles</Button>
    <Drawer.Backdrop class="bg-black/60">
      <Drawer.Content>
        <Drawer.Dialog class="rounded-t-3xl border-t border-accent/30">
          <Drawer.Handle />
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading class="text-xl">Custom styles</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
            <p>Pass Tailwind classes to any part with <code>class</code>.</p>
          </Drawer.Body>
          <Drawer.Footer>
            <Button class="w-full" slot="close">Close</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
