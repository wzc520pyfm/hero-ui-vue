<script setup lang="ts">
import { Button, Drawer } from "@hero-ui-vue/vue";
</script>
<template>
  <Drawer>
    <Drawer.Trigger>
      <Button variant="secondary">打开筛选</Button>
    </Drawer.Trigger>
    <Drawer.Backdrop variant="blur">
      <Drawer.Content placement="right">
        <Drawer.Dialog class="border-l border-border/80 bg-surface">
          <Drawer.Header>
            <Drawer.Heading class="text-foreground">筛选</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body>
            <p class="text-sm text-muted">按状态、负责人或日期缩小结果范围。</p>
          </Drawer.Body>
          <Drawer.Footer>
            <Button slot="close" variant="secondary">取消</Button>
            <Button slot="close">应用</Button>
          </Drawer.Footer>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  </Drawer>
</template>
