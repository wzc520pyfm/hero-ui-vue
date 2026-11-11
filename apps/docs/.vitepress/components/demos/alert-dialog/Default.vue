<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
</script>
<template>
  <AlertDialog>
    <Button variant="danger">Delete project</Button>
    <AlertDialog.Backdrop>
      <AlertDialog.Container>
        <AlertDialog.Dialog class="sm:max-w-[360px]">
          <AlertDialog.CloseTrigger />
          <AlertDialog.Header>
            <AlertDialog.Icon />
            <AlertDialog.Heading>Delete project?</AlertDialog.Heading>
          </AlertDialog.Header>
          <AlertDialog.Body>
            <p>This action cannot be undone. The project and all of its data will be permanently removed.</p>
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
