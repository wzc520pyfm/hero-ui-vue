<script setup lang="ts">
import { Button } from "@hero-ui-vue/vue";
import { Envelope, Globe, Plus, TrashBin } from "./icons";
</script>
<template>
  <div class="flex flex-wrap gap-3">
    <Button>
      <Globe />
      Search
    </Button>
    <Button variant="secondary">
      <Plus />
      Add Member
    </Button>
    <Button variant="tertiary">
      <Envelope />
      Email
    </Button>
    <Button variant="danger">
      <TrashBin />
      Delete
    </Button>
  </div>
</template>
