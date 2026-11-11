<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
import { TrashBin } from "../../icons";
</script>
<template>
  <AlertDialog>
    <Button variant="danger">Delete</Button>
    <AlertDialog.Backdrop>
      <AlertDialog.Container>
        <AlertDialog.Dialog class="sm:max-w-[360px]">
          <AlertDialog.CloseTrigger />
          <AlertDialog.Header>
            <AlertDialog.Icon status="danger">
              <TrashBin class="size-5" />
            </AlertDialog.Icon>
            <AlertDialog.Heading>Custom icon</AlertDialog.Heading>
          </AlertDialog.Header>
          <AlertDialog.Body>
            <p>Pass a custom icon child to <code>AlertDialog.Icon</code>. Official Gravity UI icons are replaced with docs demo icons.</p>
          </AlertDialog.Body>
          <AlertDialog.Footer>
            <Button slot="close" variant="secondary">Cancel</Button>
            <Button slot="close" variant="danger">Delete</Button>
          </AlertDialog.Footer>
        </AlertDialog.Dialog>
      </AlertDialog.Container>
    </AlertDialog.Backdrop>
  </AlertDialog>
</template>
