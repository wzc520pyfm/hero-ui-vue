<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";

const VARIANT_LABELS = {
  blur: "模糊",
  opaque: "不透明",
  transparent: "透明",
} as const;

const variants = ["opaque", "blur", "transparent"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Drawer v-for="variant in variants" :key="variant">
      <Button variant="secondary">{{ VARIANT_LABELS[variant] }}</Button>
      <Drawer.Backdrop :variant="variant">
        <Drawer.Content>
          <Drawer.Dialog>
            <Drawer.Handle />
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading>背景：{{ VARIANT_LABELS[variant] }}</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <p>此抽屉使用 <code>{{ variant }}</code> 背景变体。</p>
            </Drawer.Body>
            <Drawer.Footer>
              <Button class="w-full" slot="close">关闭</Button>
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  </div>
</template>
