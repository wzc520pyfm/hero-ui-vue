<script setup lang="ts">
import { ref } from "vue";
import { Button, InputGroup, Kbd, Spinner, TextField } from "@hero-ui-vue/vue";
import { ArrowUp, At, Microphone, PlugConnection, Plus } from "../../icons";

const value = ref("");
const isSubmitting = ref(false);

function handleSubmit() {
  if (!value.value.trim()) return;
  isSubmitting.value = true;
  setTimeout(() => {
    isSubmitting.value = false;
    value.value = "";
  }, 1000);
}
</script>
<template>
  <TextField full-width aria-label="提示输入" class="flex w-sm flex-col sm:w-lg" name="prompt">
    <InputGroup full-width class="flex flex-col gap-2 rounded-3xl py-2">
      <InputGroup.Prefix class="px-3 py-0">
        <Button aria-label="添加上下文" size="sm" variant="outline"><At /> 添加上下文</Button>
      </InputGroup.Prefix>
      <InputGroup.TextArea v-model="value" class="w-full resize-none px-3.5 py-0" placeholder="分配任务或提问…" :rows="5" />
      <InputGroup.Suffix class="flex w-full items-center gap-1.5 px-3 py-0">
        <Button is-icon-only aria-label="附加文件" title="添加文件等" size="sm" variant="tertiary">
          <Plus />
        </Button>
        <Button is-icon-only aria-label="连接应用" title="连接应用" size="sm" variant="tertiary">
          <PlugConnection />
        </Button>
        <div class="ms-auto flex items-center gap-1.5">
          <Button is-icon-only aria-label="语音输入" title="语音输入" size="sm" variant="ghost">
            <Microphone />
          </Button>
          <Button
            is-icon-only
            aria-label="发送提示"
            title="发送"
            :is-disabled="!value.trim()"
            :is-pending="isSubmitting"
            @press="handleSubmit"
            #default="{ isPending }"
          >
            <Spinner v-if="isPending" color="current" size="sm" />
            <ArrowUp v-else />
          </Button>
          <Kbd class="h-4 rounded-sm px-1">
            <Kbd.Abbr key-value="enter" />
          </Kbd>
        </div>
      </InputGroup.Suffix>
    </InputGroup>
  </TextField>
</template>
