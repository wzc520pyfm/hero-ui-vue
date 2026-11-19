<script setup lang="ts">
import { Card, Link } from "@hero-ui-vue/vue";
</script>
<template>
  <Card class="w-[400px]">
    <Card.Header>
      <Card.Title>成为 Acme 创作者！</Card.Title>
      <Card.Description>
        Visit the Acme Creator Hub to sign up today and start earning credits from your fans and followers.
      </Card.Description>
    </Card.Header>
    <Card.Footer>
      <Link href="https://heroui.com" rel="noopener noreferrer" target="_blank" aria-label="前往 Acme 创作者中心（在新标签页打开）">
        创作者中心
        <Link.Icon aria-hidden="true" />
      </Link>
    </Card.Footer>
  </Card>
</template>
