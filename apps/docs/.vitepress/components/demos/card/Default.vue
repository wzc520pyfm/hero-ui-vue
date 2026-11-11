<script setup lang="ts">
import { Card, Link } from "@hero-ui-vue/vue";
</script>
<template>
  <Card class="w-[400px]">
    <Card.Header>
      <Card.Title>Become an Acme Creator!</Card.Title>
      <Card.Description>
        Visit the Acme Creator Hub to sign up today and start earning credits from your fans and followers.
      </Card.Description>
    </Card.Header>
    <Card.Footer>
      <Link href="https://heroui.com" rel="noopener noreferrer" target="_blank" aria-label="Go to Acme Creator Hub (opens in new tab)">
        Creator Hub
        <Link.Icon aria-hidden="true" />
      </Link>
    </Card.Footer>
  </Card>
</template>
