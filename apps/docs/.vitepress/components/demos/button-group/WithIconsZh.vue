<script setup lang="ts">
import { Button, ButtonGroup } from "@hero-ui-vue/vue";
import { Envelope, Plus, TrashBin } from "../../icons";
</script>
<template>
  <ButtonGroup>
    <Button><Plus /> 添加</Button>
    <Button><Envelope /> Email</Button>
    <Button variant="danger"><TrashBin /> 删除</Button>
  </ButtonGroup>
</template>
