<script setup lang="ts">
import { Button, ButtonGroup, Description, Dropdown, Label } from "@hero-ui-vue/vue";
import { ChevronDown } from "../../icons";
</script>
<template>
  <ButtonGroup>
    <Button class="rounded-none bg-[#08872B] data-hovered:bg-[#0FBF3E]">Merge pull request</Button>
    <Dropdown>
      <Dropdown.Trigger>
        <Button
          is-icon-only
          aria-label="Merge options"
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
            text-value="Create a merge commit"
          >
            <Label>Create a merge commit</Label>
            <Description>All commits from this branch will be added to the base branch</Description>
          </Dropdown.Item>
          <Dropdown.Item
            class="flex flex-col items-start gap-1 rounded-none"
            id="squash-and-merge"
            text-value="Squash and merge"
          >
            <Label>Squash and merge</Label>
            <Description>
              The 14 commits from this branch will be combined into one commit in the base branch
            </Description>
          </Dropdown.Item>
          <Dropdown.Item
            class="flex flex-col items-start gap-1 rounded-none"
            id="rebase-and-merge"
            text-value="Rebase and merge"
          >
            <Label>Rebase and merge</Label>
            <Description>
              The 14 commits from this branch will be rebased and added to the base branch
            </Description>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  </ButtonGroup>
</template>
