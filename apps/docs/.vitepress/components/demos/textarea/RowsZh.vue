<script setup lang="ts">
import { Label, TextArea } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex w-96 flex-col gap-4">
      <div class="flex flex-col gap-2">
        <Label for="textarea-rows-3">
          简短反馈
        </Label>
        <TextArea aria-label="简短反馈" id="textarea-rows-3" placeholder="本周亮点…" :rows="3" />
      </div>
      <div class="flex flex-col gap-2">
        <Label for="textarea-rows-6">
          详细笔记
        </Label>
        <TextArea aria-label="详细笔记" id="textarea-rows-6" placeholder="写下完整的会议记录…" :rows="6" :style="{ resize: 'vertical' }" />
      </div>
    </div>
</template>
