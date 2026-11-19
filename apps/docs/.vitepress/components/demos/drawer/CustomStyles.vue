<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";
</script>
<template>
  <Drawer>
    <Drawer.Trigger>
      <Button variant="secondary">Open filters</Button>
    </Drawer.Trigger>
    <Drawer.Backdrop variant="blur">
      <Drawer.Content placement="right">
        <Drawer.Dialog class="border-l border-border/80 bg-surface">
          <Drawer.Header>
            <Drawer.Heading class="text-foreground">Filters</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
            <p class="text-sm text-muted">Narrow results by status, owner, or date.</p>
          </Drawer.Body>
          <Drawer.Footer>
            <Button slot="close" variant="secondary">Cancel</Button>
            <Button slot="close">Apply</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
