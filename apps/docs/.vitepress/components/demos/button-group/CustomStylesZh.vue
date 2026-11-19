<script setup lang="ts">
import { Button, ButtonGroup, Description, Dropdown, Label } from "@hero-ui-vue/vue";
import { ChevronDown } from "../../icons";
</script>
<template>
  <ButtonGroup>
    <Button class="rounded-none bg-[#08872B] data-hovered:bg-[#0FBF3E]">合并拉取请求</Button>
    <Dropdown>
      <Dropdown.Trigger>
        <Button
          is-icon-only
          aria-label="合并选项"
          class="rounded-none bg-[#08872B] data-hovered:bg-[#0FBF3E]"
        >
          <ButtonGroup.Separator />
          <ChevronDown class="size-4" />
        </Button>
      </Dropdown.Trigger>
      <Dropdown.Popover class="max-w-[290px] rounded-none" placement="bottom end">
        <Dropdown.Menu>
          <Dropdown.Item
            class="flex flex-col items-start gap-1 rounded-none"
            id="merge"
            text-value="创建合并提交"
          >
            <Label>创建合并提交</Label>
            <Description>此分支的所有提交将添加到基础分支</Description>
          </Dropdown.Item>
          <Dropdown.Item
            class="flex flex-col items-start gap-1 rounded-none"
            id="squash-and-merge"
            text-value="压缩并合并"
          >
            <Label>压缩并合并</Label>
            <Description>此分支的 14 个提交将在基础分支中合并为一个提交</Description>
          </Dropdown.Item>
          <Dropdown.Item
            class="flex flex-col items-start gap-1 rounded-none"
            id="rebase-and-merge"
            text-value="变基并合并"
          >
            <Label>变基并合并</Label>
            <Description>此分支的 14 个提交将变基后添加到基础分支</Description>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  </ButtonGroup>
</template>
