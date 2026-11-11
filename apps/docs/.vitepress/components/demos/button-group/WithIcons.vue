<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
import { Envelope, Plus, TrashBin } from "../../icons";
</script>
<template>
  <ButtonGroup>
    <Button><Plus /> Add</Button>
    <Button><Envelope /> Email</Button>
    <Button variant="danger"><TrashBin /> Delete</Button>
  </ButtonGroup>
</template>
