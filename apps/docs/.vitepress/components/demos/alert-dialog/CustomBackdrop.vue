<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
</script>
<template>
  <AlertDialog>
    <Button variant="danger">Open</Button>
    <AlertDialog.Backdrop class="bg-danger/30">
      <AlertDialog.Container>
        <AlertDialog.Dialog class="sm:max-w-[360px]">
          <AlertDialog.CloseTrigger />
          <AlertDialog.Header>
            <AlertDialog.Icon />
            <AlertDialog.Heading>Custom backdrop</AlertDialog.Heading>
          </AlertDialog.Header>
          <AlertDialog.Body>
            <p>Pass extra classes to <code>AlertDialog.Backdrop</code> to restyle the overlay.</p>
          </AlertDialog.Body>
          <AlertDialog.Footer>
            <Button slot="close" variant="secondary">Cancel</Button>
            <Button slot="close" variant="danger">Confirm</Button>
          </AlertDialog.Footer>
        </AlertDialog.Dialog>
      </AlertDialog.Container>
    </AlertDialog.Backdrop>
  </AlertDialog>
</template>
