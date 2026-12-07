<script setup lang="ts">
import { ref } from "vue";
import { Button, Drawer, useOverlayState } from "@hero-ui-vue/vue";

const isOpen = ref(false);
const state = useOverlayState();
</script>
<template>
  <div class="flex max-w-md flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold text-foreground">With v-model:is-open</h3>
      <p class="text-sm leading-relaxed text-pretty text-muted">Control the drawer using Vue's <code class="text-foreground">ref</code> + <code class="text-foreground">v-model:is-open</code> (official React <code>useState</code> / <code>isOpen</code> + <code>onOpenChange</code>) for simple state management.</p>
      <div class="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <div class="flex w-full items-center justify-between">
          <p class="text-xs text-muted">Status: <span class="font-mono font-medium text-foreground">{{ isOpen ? "open" : "closed" }}</span></p>
        </div>
        <div class="flex gap-2">
          <Button size="sm" variant="secondary" @press="isOpen = true">Open Drawer</Button>
          <Button size="sm" variant="tertiary" @press="isOpen = !isOpen">Toggle</Button>
        </div>
      </div>

      <Drawer.Backdrop v-model:is-open="isOpen">
        <Drawer.Content placement="right">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Controlled with v-model:is-open</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <p>This drawer is controlled by Vue's <code>ref</code>. Pass <code>v-model:is-open</code> on Backdrop (official <code>isOpen</code> and <code>onOpenChange</code>) to manage the drawer state externally.</p>
            </Drawer.Body>
            <Drawer.Footer>
              <Button slot="close" variant="secondary">Close</Button>
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </div>

    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold text-foreground">With useOverlayState()</h3>
      <p class="text-sm leading-relaxed text-pretty text-muted">Use the <code class="text-foreground">useOverlayState</code> hook for a cleaner API with convenient methods like <code>open()</code>, <code>close()</code>, and <code>toggle()</code>.</p>
      <div class="flex flex-col items-start gap-3 rounded-2xl bg-surface p-4 shadow-sm">
        <div class="flex w-full items-center justify-between">
          <p class="text-xs text-muted">Status: <span class="font-mono font-medium text-foreground">{{ state.isOpen ? "open" : "closed" }}</span></p>
        </div>
        <div class="flex gap-2">
          <Button size="sm" variant="secondary" @press="state.open()">Open Drawer</Button>
          <Button size="sm" variant="tertiary" @press="state.toggle()">Toggle</Button>
        </div>
      </div>

      <Drawer.Backdrop :is-open="state.isOpen" @update:is-open="state.setOpen">
        <Drawer.Content placement="right">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Controlled with useOverlayState()</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <p>The <code>useOverlayState</code> hook provides dedicated methods for common operations. No need to manually create callbacks—just use <code>state.open()</code>, <code>state.close()</code>, or <code>state.toggle()</code>.</p>
            </Drawer.Body>
            <Drawer.Footer>
              <Button slot="close" variant="secondary">Close</Button>
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </div>
  </div>
</template>
