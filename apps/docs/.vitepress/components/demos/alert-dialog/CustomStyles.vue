<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";
</script>
<template>
  <AlertDialog>
    <Button variant="danger">Custom styles</Button>
    <AlertDialog.Backdrop class="bg-black/60">
      <AlertDialog.Container>
        <AlertDialog.Dialog class="sm:max-w-[360px] rounded-3xl border border-danger/30 shadow-xl">
          <AlertDialog.CloseTrigger />
          <AlertDialog.Header class="px-6 pt-6">
            <AlertDialog.Icon />
            <AlertDialog.Heading class="text-xl">Custom styles</AlertDialog.Heading>
          </AlertDialog.Header>
          <AlertDialog.Body class="px-6">
            <p>Pass Tailwind classes to any part with <code>class</code>.</p>
          </AlertDialog.Body>
          <AlertDialog.Footer class="px-6 pb-6">
            <Button slot="close" variant="secondary">Cancel</Button>
            <Button slot="close" variant="danger">Delete</Button>
          </AlertDialog.Footer>
        </AlertDialog.Dialog>
      </AlertDialog.Container>
    </AlertDialog.Backdrop>
  </AlertDialog>
</template>
