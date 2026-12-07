<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";

const paragraphs = Array.from({ length: 20 }, (_, i) => i + 1);
</script>
<template>
  <Drawer>
    <Button variant="secondary">Terms & Conditions</Button>
    <Drawer.Backdrop>
      <Drawer.Content>
        <Drawer.Dialog>
          <Drawer.Handle />
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading>Terms & Conditions</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
            <p v-for="n in paragraphs" :key="n" class="mb-3">Paragraph {{ n }}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam.</p>
          </Drawer.Body>
          <Drawer.Footer>
            <Button slot="close" variant="secondary">Decline</Button>
            <Button slot="close">Accept</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
