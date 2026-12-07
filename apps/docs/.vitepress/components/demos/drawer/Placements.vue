<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";

const placements = ["bottom", "top", "left", "right"] as const;

function label(p: string) {
  return p.charAt(0).toUpperCase() + p.slice(1);
}
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Drawer v-for="placement in placements" :key="placement">
      <Button variant="secondary">{{ label(placement) }}</Button>
      <Drawer.Backdrop>
        <Drawer.Content :placement="placement">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Handle v-if="placement === 'bottom'" />
            <Drawer.Header>
              <Drawer.Heading>{{ label(placement) }} Drawer</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <p>This drawer slides in from the <strong>{{ placement }}</strong> edge of the screen.</p>
            </Drawer.Body>
            <Drawer.Footer>
              <Button slot="close" variant="secondary">Cancel</Button>
              <Button slot="close">Done</Button>
            </Drawer.Footer>
            <Drawer.Handle v-if="placement === 'top'" />
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  </div>
</template>
