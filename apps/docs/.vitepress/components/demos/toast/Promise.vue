<script setup lang="ts">
import { Button, toast } from "@hero-ui-vue/vue";

const uploadFile = () =>
  new Promise<{ filename: string; size: number }>((resolve) => {
    setTimeout(() => resolve({ filename: "document.pdf", size: 1024 }), 2000);
  });

const createEvent = () =>
  new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Network error. Please try again.")), 2000);
  });

const saveData = () =>
  new Promise<{ count: number }>((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > 0.5) resolve({ count: 42 });
      else reject(new Error("Failed to save data"));
    }, 2000);
  });
</script>
<template>
  <div class="flex h-full max-w-2xl flex-col items-center justify-center gap-8">
    <div class="w-full space-y-3">
      <div class="text-center">
        <h3 class="text-sm font-medium">Using toast.promise()</h3>
        <p class="text-xs text-muted">Automatically handles loading, success, and error states</p>
      </div>
      <div class="flex w-full flex-wrap items-center justify-center gap-4">
        <Button
          size="sm"
          variant="secondary"
          @press="
            toast.promise(uploadFile(), {
              error: 'Failed to upload file',
              loading: 'Uploading file...',
              success: (data) => `File ${data.filename} uploaded (${data.size}KB)`,
            })
          "
        >
          Upload file
        </Button>
        <Button
          size="sm"
          variant="secondary"
          @press="
            toast.promise(createEvent(), {
              error: (err) => err.message,
              loading: 'Creating event...',
              success: 'Event created',
            })
          "
        >
          Create event (error)
        </Button>
        <Button
          size="sm"
          variant="secondary"
          @press="
            toast.promise(saveData(), {
              error: (err) => err.message,
              loading: 'Saving changes...',
              success: (data) => `Saved ${data.count} items`,
            })
          "
        >
          Save data
        </Button>
      </div>
    </div>
  </div>
</template>
