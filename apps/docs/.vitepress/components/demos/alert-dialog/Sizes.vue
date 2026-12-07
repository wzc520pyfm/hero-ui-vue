<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
import { RocketIcon } from "../gravity-icons";

const sizes = ["xs", "sm", "md", "lg", "cover"] as const;

function label(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <AlertDialog v-for="size in sizes" :key="size">
      <Button variant="secondary">{{ label(size) }}</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container :size="size">
          <AlertDialog.Dialog>
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon class="bg-default text-foreground">
                <RocketIcon class="size-5" />
              </AlertDialog.Icon>
              <AlertDialog.Heading>Size: {{ label(size) }}</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p v-if="size === 'cover'">This alert dialog uses the <code>cover</code> size variant. It spans the full screen with margins: 16px on mobile and 40px on desktop. Maintains rounded corners and standard padding. Perfect for critical confirmations that need maximum width while preserving alert dialog aesthetics.</p>
              <p v-else>This alert dialog uses the <code>{{ size }}</code> size variant. On mobile devices, all sizes adapt to near full-width for optimal viewing. On desktop, each size provides a different maximum width to suit various content needs.</p>
            </AlertDialog.Body>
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
