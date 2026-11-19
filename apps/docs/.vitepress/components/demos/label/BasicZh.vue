<script setup lang="ts">
import { Input, Label } from "@hero-ui-vue/vue";
</script>
<template>
    <div class="flex flex-col gap-1">
      <Label for="name">
        姓名
      </Label>
      <Input class="w-64" id="name" placeholder="输入你的姓名" type="text" />
    </div>
</template>
