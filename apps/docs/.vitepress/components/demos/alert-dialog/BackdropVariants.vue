<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
const variants = ["opaque", "blur", "transparent"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <AlertDialog v-for="variant in variants" :key="variant">
      <Button variant="secondary">{{ variant }}</Button>
      <AlertDialog.Backdrop :variant="variant">
        <AlertDialog.Container>
          <AlertDialog.Dialog class="sm:max-w-[360px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon />
              <AlertDialog.Heading>Backdrop: {{ variant }}</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>This alert dialog uses the <code>{{ variant }}</code> backdrop variant.</p>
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
