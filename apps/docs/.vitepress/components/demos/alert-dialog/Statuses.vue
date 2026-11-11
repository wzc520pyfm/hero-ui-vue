<script setup lang="ts">
import { AlertDialog, Button } from "@hero-ui-vue/vue";

const statuses = ["default", "accent", "success", "warning", "danger"] as const;
</script>
<template>
  <div class="flex flex-wrap gap-4">
    <AlertDialog v-for="status in statuses" :key="status">
      <Button variant="secondary">{{ status }}</Button>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog class="sm:max-w-[360px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon :status="status" />
              <AlertDialog.Heading>Status: {{ status }}</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>The icon uses <code>status="{{ status }}"</code>. The default status is <code>danger</code>.</p>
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
</template>
