<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
const variants = ["opaque", "blur", "transparent"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <Sheet v-for="variant in variants" :key="variant">
      <Sheet.Trigger>
        <Button variant="secondary">{{ variant }}</Button>
      </Sheet.Trigger>
      <Sheet.Backdrop :variant="variant">
        <Sheet.Content>
          <Sheet.Dialog>
            <Sheet.Handle />
            <Sheet.CloseTrigger />
            <Sheet.Header>
              <Sheet.Heading>背景： {{ variant }}</Sheet.Heading>
            </Sheet.Header>
            <Sheet.Body>
              <p>此面板使用 <code>{{ variant }}</code> backdrop variant.</p>
            </Sheet.Body>
          </Sheet.Dialog>
        </Sheet.Content>
      </Sheet.Backdrop>
    </Sheet>
  </div>
</template>
