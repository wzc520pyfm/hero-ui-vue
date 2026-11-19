<script setup lang="ts">
import { ProgressCircle } from "@hero-ui-vue/vue";
defineOptions({ inheritAttrs: false });
</script>

<template>
<ProgressCircle aria-label="加载中" :value="60" v-bind="$attrs">
      <ProgressCircle.Track>
        <ProgressCircle.TrackCircle />
        <ProgressCircle.FillCircle />
      </ProgressCircle.Track>
    </ProgressCircle>
</template>
