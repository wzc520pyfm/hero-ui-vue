<script setup lang="ts">
import { ref } from "vue";
import { AlertDialog, Button } from "@hero-ui-vue/vue";
const portalContainer = ref<HTMLElement | null>(null);
</script>
<template>
  <div class="flex flex-col gap-4">
    <p class="text-sm">
      Official <code>UNSTABLE_portalContainer</code> maps to <code>portalContainer</code>.
    </p>
    <div
      ref="portalContainer"
      class="relative flex h-[320px] items-center justify-center overflow-hidden rounded bg-muted/20"
      style="transform: translate(0)"
    >
      <AlertDialog v-if="portalContainer">
        <Button variant="danger">Open</Button>
        <AlertDialog.Backdrop class="h-full" :portal-container="portalContainer">
          <AlertDialog.Container class="h-full max-h-full">
            <AlertDialog.Dialog class="sm:max-w-md">
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon />
                <AlertDialog.Heading>Custom portal</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>This alert is portaled into the boxed container.</p>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button slot="close" variant="secondary">Cancel</Button>
                <Button slot="close" variant="danger">Confirm</Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </div>
  </div>
</template>
