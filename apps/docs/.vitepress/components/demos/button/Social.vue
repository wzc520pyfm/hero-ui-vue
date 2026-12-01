<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
import { AppleIcon, GitHubIcon, GoogleIcon } from "./icons";
</script>
<template>
  <div class="flex w-full max-w-xs flex-col gap-3" style="max-width: 20rem">
    <Button class="w-full" variant="tertiary">
      <GoogleIcon />
      Sign in with Google
    </Button>
    <Button class="w-full" variant="tertiary">
      <GitHubIcon />
      Sign in with GitHub
    </Button>
    <Button class="w-full" variant="tertiary">
      <AppleIcon />
      Sign in with Apple
    </Button>
  </div>
</template>
