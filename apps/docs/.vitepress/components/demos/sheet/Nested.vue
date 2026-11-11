<script setup lang="ts">
import { Button, Sheet } from "@hero-ui-vue/vue";
</script>
<template>
  <Sheet>
    <Sheet.Trigger>
      <Button variant="secondary">Open parent</Button>
    </Sheet.Trigger>
    <Sheet.Backdrop>
      <Sheet.Content>
        <Sheet.Dialog>
          <Sheet.Handle />
          <Sheet.CloseTrigger />
          <Sheet.Header>
            <Sheet.Heading>Parent sheet</Sheet.Heading>
          </Sheet.Header>
          <Sheet.Body class="flex flex-col gap-3">
            <p>Open a nested sheet from inside the parent. The parent gets <code>data-has-descendants</code>.</p>
            <Sheet.NestedRoot>
              <Sheet.Trigger>
                <Button variant="secondary">Open nested</Button>
              </Sheet.Trigger>
              <Sheet.Backdrop>
                <Sheet.Content>
                  <Sheet.Dialog>
                    <Sheet.Handle />
                    <Sheet.CloseTrigger />
                    <Sheet.Header>
                      <Sheet.Heading>Nested sheet</Sheet.Heading>
                    </Sheet.Header>
                    <Sheet.Body>
                      <p>NestedRoot must be rendered inside a parent Sheet. It does not re-lock body scroll.</p>
                    </Sheet.Body>
                    <Sheet.Footer>
                      <Sheet.Close>
                        <Button class="w-full">Close nested</Button>
                      </Sheet.Close>
                    </Sheet.Footer>
                  </Sheet.Dialog>
                </Sheet.Content>
              </Sheet.Backdrop>
            </Sheet.NestedRoot>
          </Sheet.Body>
        </Sheet.Dialog>
      </Sheet.Content>
    </Sheet.Backdrop>
  </Sheet>
</template>
