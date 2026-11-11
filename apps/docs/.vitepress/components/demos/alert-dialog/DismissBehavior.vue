<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex max-w-sm flex-col gap-6">
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">Defaults (non-dismissable)</h3>
      <p class="text-sm text-muted">
        Unlike Modal, AlertDialog defaults to <code>isDismissable=false</code> and
        <code>isKeyboardDismissDisabled=true</code> so users must confirm or cancel explicitly.
      </p>
      <AlertDialog>
        <Button variant="danger">Open default</Button>
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog class="sm:max-w-[360px]">
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon />
                <AlertDialog.Heading>Requires an explicit action</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>Clicking the backdrop or pressing Escape will not close this alert.</p>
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
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">Allow dismiss</h3>
      <AlertDialog>
        <Button variant="secondary">Open dismissable</Button>
        <AlertDialog.Backdrop :is-dismissable="true" :is-keyboard-dismiss-disabled="false">
          <AlertDialog.Container>
            <AlertDialog.Dialog class="sm:max-w-[360px]">
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon status="warning" />
                <AlertDialog.Heading>Dismissable alert</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>Backdrop click and Escape will close this alert.</p>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button slot="close" variant="secondary">Cancel</Button>
                <Button slot="close">Confirm</Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </div>
  </div>
</template>
