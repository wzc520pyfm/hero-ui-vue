<script setup lang="ts">
import { Button, Card, ScrollShadow } from "@hero-ui-vue/vue";
const paragraphs = Array.from({ length: 10 });
</script>
<template>
  <Card class="max-w-[400px]">
    <Card.Header>
      <Card.Title>条款与条件</Card.Title>
      <Card.Description>继续前请先阅读</Card.Description>
    </Card.Header>
    <Card.Content class="p-0">
      <ScrollShadow class="h-[300px] px-4" :size="80">
        <div class="space-y-4">
          <p v-for="(_, idx) in paragraphs" :key="`scroll-shadow-lorem-content-${idx}`">
            段落 {{ idx + 1 }}：Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            pulvinar risus non risus hendrerit venenatis. Pellentesque sit amet hendrerit risus,
            sed porttitor quam. Morbi accumsan cursus enim, sed ultricies sapien.
          </p>
        </div>
      </ScrollShadow>
    </Card.Content>
    <Card.Footer class="mt-4 flex flex-row gap-2">
      <Button class="w-full" variant="secondary">Cancel</Button>
      <Button class="w-full">接受</Button>
    </Card.Footer>
  </Card>
</template>
