<script setup lang="ts">
import { ref } from "vue";
import { Button, Drawer, useOverlayState } from "@hero-ui-vue/vue";
const isOpen = ref(false);
const state = useOverlayState();
</script>
<template>
  <div class="flex max-w-md flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold">With v-model:is-open</h3>
      <div class="flex gap-2">
        <Button size="sm" variant="secondary" @press="isOpen = true">Open</Button>
        <Button size="sm" variant="tertiary" @press="isOpen = !isOpen">Toggle</Button>
      </div>
      <Drawer.Backdrop v-model:is-open="isOpen">
        <Drawer.Content>
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Controlled drawer</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <p>Controlled with <code>v-model:is-open</code> on Backdrop.</p>
            </Drawer.Body>
            <Drawer.Footer>
              <Button class="w-full" slot="close">Close</Button>
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </div>
    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold">With useOverlayState()</h3>
      <Button size="sm" variant="secondary" @press="state.open()">Open with hook</Button>
      <Drawer :state="state">
        <Drawer.Backdrop>
          <Drawer.Content>
            <Drawer.Dialog>
              <Drawer.CloseTrigger />
              <Drawer.Header>
                <Drawer.Heading>Hook-controlled drawer</Drawer.Heading>
              </Drawer.Header>
              <Drawer.Body>
                <p>Pass <code>state</code> from <code>useOverlayState()</code>.</p>
              </Drawer.Body>
              <Drawer.Footer>
                <Button class="w-full" slot="close">Close</Button>
              </Drawer.Footer>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>
    </div>
  </div>
</template>
