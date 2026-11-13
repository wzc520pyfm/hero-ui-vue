<script setup lang="ts">
import { Link } from "@hero-ui-vue/vue";
</script>
<template>
  <!-- Official React `render` maps to the Vue `as` prop:
       the host element is overridden, classes and press state stay. -->
  <Link href="#" as="span" data-custom="foo">
    Call to action
    <Link.Icon />
  </Link>
</template>
