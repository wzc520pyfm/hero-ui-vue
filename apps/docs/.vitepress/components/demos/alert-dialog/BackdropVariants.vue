<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";

const variants = ["opaque", "blur", "transparent"] as const;

function label(v: string) {
  return v.charAt(0).toUpperCase() + v.slice(1);
}

const bodies: Record<string, string> = {
  opaque: "An opaque dark backdrop that completely obscures the background, providing maximum focus on the dialog.",
  blur: "A blurred backdrop that softly obscures the background while maintaining visual context.",
  transparent: "A transparent backdrop that keeps the background fully visible, useful for less critical confirmations.",
};
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <AlertDialog v-for="variant in variants" :key="variant">
      <Button variant="secondary">{{ label(variant) }}</Button>
      <AlertDialog.Backdrop :variant="variant">
        <AlertDialog.Container>
          <AlertDialog.Dialog class="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="accent" />
              <AlertDialog.Heading>Backdrop: {{ label(variant) }}</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body><p>{{ bodies[variant] }}</p></AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">Cancel</Button>
              <Button slot="close">Confirm</Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  </div>
</template>
