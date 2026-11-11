<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
</script>
<template>
  <div class="flex max-w-2xl flex-col gap-8">
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">Using slot="close"</h3>
      <AlertDialog>
        <Button variant="danger">Open</Button>
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog class="sm:max-w-[360px]">
              <AlertDialog.Header>
                <AlertDialog.Icon />
                <AlertDialog.Heading>slot="close"</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>Footer buttons use <code>slot="close"</code>.</p>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button slot="close" variant="secondary">Cancel</Button>
                <Button slot="close" variant="danger">Delete</Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </div>
    <div class="flex flex-col gap-2">
      <h3 class="text-lg font-semibold">Using Dialog slot props</h3>
      <AlertDialog>
        <Button variant="danger">Open</Button>
        <AlertDialog.Backdrop>
          <AlertDialog.Container>
            <AlertDialog.Dialog v-slot="{ close }" class="sm:max-w-[360px]">
              <AlertDialog.Header>
                <AlertDialog.Icon />
                <AlertDialog.Heading>close()</AlertDialog.Heading>
              </AlertDialog.Header>
              <AlertDialog.Body>
                <p>Call <code>close</code> from the Dialog scoped slot to dismiss after custom logic.</p>
              </AlertDialog.Body>
              <AlertDialog.Footer>
                <Button variant="secondary" @press="close">Cancel</Button>
                <Button variant="danger" @press="close">Delete</Button>
              </AlertDialog.Footer>
            </AlertDialog.Dialog>
          </AlertDialog.Container>
        </AlertDialog.Backdrop>
      </AlertDialog>
    </div>
  </div>
</template>
