<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";
const placements = ["bottom", "top", "left", "right"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Drawer v-for="placement in placements" :key="placement">
      <Button variant="secondary">{{ placement }}</Button>
      <Drawer.Backdrop>
        <Drawer.Content :placement="placement">
          <Drawer.Dialog>
            <Drawer.Handle />
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Placement: {{ placement }}</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <p>This drawer slides in from the <code>{{ placement }}</code> edge. Placement is set on <code>Drawer.Content</code>.</p>
            </Drawer.Body>
            <Drawer.Footer>
              <Button class="w-full" slot="close">Close</Button>
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  </div>
</template>
