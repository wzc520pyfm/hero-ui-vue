<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";

const PLACEMENT_LABELS = {
  bottom: "底部",
  left: "左侧",
  right: "右侧",
  top: "顶部",
} as const;

const placements = ["bottom", "top", "left", "right"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Drawer v-for="placement in placements" :key="placement">
      <Button variant="secondary">{{ PLACEMENT_LABELS[placement] }}</Button>
      <Drawer.Backdrop>
        <Drawer.Content :placement="placement">
          <Drawer.Dialog>
            <Drawer.CloseTrigger />
            <Drawer.Handle v-if="placement === 'bottom'" />
            <Drawer.Header>
              <Drawer.Heading>{{ PLACEMENT_LABELS[placement] }}抽屉</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <p>此抽屉从屏幕<strong>{{ PLACEMENT_LABELS[placement] }}</strong>边缘滑入。</p>
            </Drawer.Body>
            <Drawer.Footer>
              <Button slot="close" variant="secondary">取消</Button>
              <Button slot="close">完成</Button>
            </Drawer.Footer>
            <Drawer.Handle v-if="placement === 'top'" />
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  </div>
</template>
