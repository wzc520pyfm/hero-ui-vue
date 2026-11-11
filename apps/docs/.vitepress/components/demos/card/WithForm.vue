<script setup lang="ts">
import { Button, Card } from "@hero-ui-vue/vue";
</script>
<template>
  <Card class="w-[360px]">
    <Card.Header>
      <Card.Title>Sign in</Card.Title>
      <Card.Description>
        Official Hero UI uses Form and Input here. Those components are not in this Vue batch, so this example uses native fields.
      </Card.Description>
    </Card.Header>
    <Card.Content class="flex flex-col gap-3">
      <label class="flex flex-col gap-1 text-sm">
        Email
        <input class="rounded-medium border bg-transparent px-3 py-2" type="email" placeholder="you@example.com" />
      </label>
      <label class="flex flex-col gap-1 text-sm">
        Password
        <input class="rounded-medium border bg-transparent px-3 py-2" type="password" />
      </label>
    </Card.Content>
    <Card.Footer>
      <Button type="submit">Continue</Button>
    </Card.Footer>
  </Card>
</template>
