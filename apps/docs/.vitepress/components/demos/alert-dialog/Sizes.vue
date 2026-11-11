<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
const sizes = ["xs", "sm", "md", "lg", "cover"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <AlertDialog v-for="size in sizes" :key="size">
      <Button variant="secondary">{{ size }}</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container :size="size">
          <AlertDialog.Dialog>
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon />
              <AlertDialog.Heading>Size: {{ size }}</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>This alert dialog uses the <code>{{ size }}</code> size variant.</p>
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
</template>
