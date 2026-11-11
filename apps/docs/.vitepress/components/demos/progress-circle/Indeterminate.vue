<script setup lang="ts">
import { ProgressCircle } from "@hero-ui-vue/vue";
</script>

<template>
<ProgressCircle aria-label="Loading" is-indeterminate>
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
</template>
