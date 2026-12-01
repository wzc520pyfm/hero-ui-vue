<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
import { AppleIcon, GitHubIcon, GoogleIcon } from "./icons";
</script>
<template>
  <div class="flex w-full max-w-xs flex-col gap-3" style="max-width: 20rem">
    <Button class="w-full" variant="tertiary">
      <GoogleIcon />
      使用 Google 登录
    </Button>
    <Button class="w-full" variant="tertiary">
      <GitHubIcon />
      使用 GitHub 登录
    </Button>
    <Button class="w-full" variant="tertiary">
      <AppleIcon />
      使用 Apple 登录
    </Button>
  </div>
</template>
