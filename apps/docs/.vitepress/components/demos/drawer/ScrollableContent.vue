<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";
</script>
<template>
  <Drawer>
    <Button variant="secondary">Scrollable content</Button>
    <Drawer.Backdrop>
      <Drawer.Content>
        <Drawer.Dialog>
          <Drawer.Handle />
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading>Scrollable body</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
            <p v-for="n in 20" :key="n" class="mb-3 text-sm text-muted">
              Row {{ n }}. The body scrolls independently of the header and footer.
            </p>
          </Drawer.Body>
          <Drawer.Footer>
            <Button class="w-full" slot="close">Close</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
