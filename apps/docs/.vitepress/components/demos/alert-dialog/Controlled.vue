<script setup lang="ts">
import { ref } from "vue";
import { AlertDialog, Button, useOverlayState } from "@hero-ui-vue/vue";

const isOpen = ref(false);
const state = useOverlayState();
</script>
<template>
  <div class="flex max-w-md flex-col gap-8">
    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold">With v-model:is-open</h3>
      <p class="text-sm text-muted">
        Official <code>isOpen</code> / <code>onOpenChange</code> map to
        <code>v-model:is-open</code> + <code>@open-change</code>.
      </p>
      <div class="flex gap-2">
        <Button size="sm" variant="danger" @press="isOpen = true">Open</Button>
        <Button size="sm" variant="tertiary" @press="isOpen = !isOpen">Toggle</Button>
      </div>
      <AlertDialog.Backdrop v-model:is-open="isOpen">
        <AlertDialog.Container>
          <AlertDialog.Dialog class="sm:max-w-[360px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon />
              <AlertDialog.Heading>Controlled alert</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>This dialog is controlled with <code>v-model:is-open</code> on the Backdrop.</p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="secondary">Cancel</Button>
              <Button slot="close" variant="danger">Confirm</Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </div>
    <div class="flex flex-col gap-3">
      <h3 class="text-lg font-semibold">With useOverlayState()</h3>
      <Button size="sm" variant="danger" @press="state.open()">Open with hook</Button>
      <AlertDialog :state="state">
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog class="sm:max-w-[360px]">
              <AlertDialog.CloseTrigger />
              <AlertDialog.Header>
                <AlertDialog.Icon />
                <AlertDialog.Heading>Hook-controlled alert</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>Share a <code>useOverlayState()</code> object through the <code>state</code> prop.</p>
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
  </div>
</template>
