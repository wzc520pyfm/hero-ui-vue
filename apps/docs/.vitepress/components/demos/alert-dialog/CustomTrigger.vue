<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
import { TrashBin } from "../../icons";
</script>
<template>
  <AlertDialog>
    <AlertDialog.Trigger class="group flex items-center gap-3 rounded-2xl bg-surface p-4 shadow-xs select-none hover:bg-surface-secondary">
      <div class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-danger-soft text-danger-soft-foreground">
        <TrashBin class="size-6" />
      </div>
      <div class="flex flex-1 flex-col gap-0.5">
        <p class="text-sm font-semibold">Delete project</p>
        <p class="text-xs text-muted">This cannot be undone</p>
      </div>
    </AlertDialog.Trigger>
    <AlertDialog.Backdrop>
      <AlertDialog.Container>
        <AlertDialog.Dialog class="sm:max-w-[360px]">
          <AlertDialog.CloseTrigger />
          <AlertDialog.Header>
            <AlertDialog.Icon />
            <AlertDialog.Heading>Delete project?</AlertDialog.Heading>
          </AlertDialog.Header>
          <AlertDialog.Body>
            <p>Use <code>AlertDialog.Trigger</code> for a custom trigger beyond a standard button.</p>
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
