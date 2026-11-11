<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";
</script>
<template>
  <Drawer>
    <Button variant="secondary">Non-dismissable</Button>
    <Drawer.Backdrop :is-dismissable="false" :is-keyboard-dismiss-disabled="true">
      <Drawer.Content>
        <Drawer.Dialog>
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading>Non-dismissable drawer</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
            <p>Backdrop click and Escape are disabled. Use an explicit close action.</p>
          </Drawer.Body>
          <Drawer.Footer>
            <Button class="w-full" slot="close">Close</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
