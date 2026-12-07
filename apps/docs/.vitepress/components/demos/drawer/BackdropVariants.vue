<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";

const variants = ["opaque", "blur", "transparent"] as const;

function label(v: string) {
  return v.charAt(0).toUpperCase() + v.slice(1);
}
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Drawer v-for="variant in variants" :key="variant">
      <Button variant="secondary">{{ label(variant) }}</Button>
      <Drawer.Backdrop :variant="variant">
        <Drawer.Content>
          <Drawer.Dialog>
            <Drawer.Handle />
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>Backdrop: {{ label(variant) }}</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <p>This drawer uses the <code>{{ variant }}</code> backdrop variant.</p>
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
