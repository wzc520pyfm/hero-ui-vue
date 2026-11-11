<script setup lang="ts">
import { Toast, ToastQueue } from "@hero-ui-vue/vue";
import { Button } from "@hero-ui-vue/vue";

const placements = ["top start", "top", "top end", "bottom start", "bottom", "bottom end"] as const;
type Placement = (typeof placements)[number];
const placementQueues = Object.fromEntries(
  placements.map((placement) => [placement, new ToastQueue({ maxVisibleToasts: 3 })]),
) as Record<Placement, ToastQueue>;

function showToast(placement: Placement) {
  placementQueues[placement].add({
    description: "Event has been created",
    title: "Event created",
    variant: "default",
  });
}
</script>
<template>
  <div class="flex h-full flex-col items-center justify-center gap-6">
    <Toast.Provider
      v-for="placement in placements"
      :key="placement"
      :placement="placement"
      :queue="placementQueues[placement]"
    />
    <div class="flex max-w-xs flex-wrap justify-center gap-2">
      <Button
        v-for="placement in placements"
        :key="placement"
        size="sm"
        variant="secondary"
        @press="showToast(placement)"
      >
        {{ placement }}
      </Button>
    </div>
  </div>
</template>
