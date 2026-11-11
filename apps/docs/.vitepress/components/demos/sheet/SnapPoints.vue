<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
const snapPointValues = ["148px", "355px"];
</script>
<template>
  <Sheet :snap-points="snapPointValues">
    <Sheet.Trigger>
      <Button variant="secondary">Snap Points</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.Header>
            <Sheet.Heading>Snap Points</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body>
            <div class="flex flex-col gap-4">
              <p class="text-sm text-muted">
                This sheet opens at 148px and snaps again at 355px. Official trailing
                <code>1</code> / <code>"100%"</code> sentinels are dropped automatically.
              </p>
              <p v-for="n in 6" :key="n" class="text-sm text-muted">More content at this level ({{ n }}).</p>
            </div>
          </Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
