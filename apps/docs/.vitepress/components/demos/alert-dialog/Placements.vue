<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
const placements = ["auto", "center", "top", "bottom"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <AlertDialog v-for="placement in placements" :key="placement">
      <Button variant="secondary">{{ placement }}</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container :placement="placement">
          <AlertDialog.Dialog class="sm:max-w-[360px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon />
              <AlertDialog.Heading>Placement: {{ placement }}</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>Positioned with <code>placement="{{ placement }}"</code>.</p>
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
