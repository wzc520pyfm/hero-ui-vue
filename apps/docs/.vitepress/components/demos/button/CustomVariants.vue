<script setup lang="ts">
import { Button, buttonVariants, tv } from "@hero-ui-vue/vue";

const myButtonVariants = tv({
  extend: buttonVariants,
  base: "text-md font-semibold shadow-md text-shadow-lg data-[pending=true]:opacity-40",
  defaultVariants: { radius: "full", variant: "primary" },
  variants: {
    radius: {
      full: "rounded-full",
      lg: "rounded-lg",
      md: "rounded-md",
      sm: "rounded-sm",
    },
    size: {
      lg: "h-12 px-8",
      md: "h-11 px-6",
      sm: "h-10 px-4",
      xl: "h-13 px-10",
    },
    variant: {
      primary: "text-white dark:bg-white/10 dark:text-white dark:hover:bg-white/15",
    },
  },
});
</script>
<template>
  <Button :class="myButtonVariants({ radius: 'full', variant: 'primary' })">Custom Button</Button>
</template>
