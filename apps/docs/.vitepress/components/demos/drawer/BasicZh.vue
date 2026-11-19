<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";
</script>
<template>
  <Drawer>
    <Button variant="secondary">打开抽屉</Button>
    <Drawer.Backdrop>
      <Drawer.Content>
        <Drawer.Dialog>
          <Drawer.Handle />
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading>Drawer title</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
            <p>Slide-out panel for supplementary content and actions. Drag the handle to dismiss.</p>
          </Drawer.Body>
          <Drawer.Footer>
            <Button slot="close" variant="secondary">取消</Button>
            <Button slot="close">Save</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
