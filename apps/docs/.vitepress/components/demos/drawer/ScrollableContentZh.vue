<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";

const paragraphs = Array.from({ length: 20 }, (_, i) => i + 1);
</script>
<template>
  <Drawer>
    <Button variant="secondary">条款与条件</Button>
    <Drawer.Backdrop>
      <Drawer.Content>
        <Drawer.Dialog>
          <Drawer.Handle />
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading>条款与条件</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
            <p v-for="n in paragraphs" :key="n" class="mb-3">段落 {{ n }}：Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus, sed porttitor quam.</p>
          </Drawer.Body>
          <Drawer.Footer>
            <Button slot="close" variant="secondary">拒绝</Button>
            <Button slot="close">接受</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
