<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
import { buttonVariants, tv } from "@heroui/styles";

const myButtonVariants = tv({
  extend: buttonVariants,
  base: "text-md font-semibold shadow-md data-[pending=true]:opacity-40",
  defaultVariants: { radius: "full", variant: "primary" },
  variants: {
    radius: {
      full: "rounded-full",
      lg: "rounded-lg",
      md: "rounded-md",
      sm: "rounded-sm",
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
