<script setup lang="ts">
import { Avatar, Dropdown, Label } from "@hero-ui-vue/vue";
import { ArrowRightFromSquare, Gear, Persons } from "./icons";
</script>
<template>
  <Dropdown>
    <Dropdown.Trigger class="rounded-full">
      <Avatar>
        <Avatar.Image
          alt="Junior Garcia"
          src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg"
        />
        <Avatar.Fallback :delay-ms="600">JD</Avatar.Fallback>
      </Avatar>
    </Dropdown.Trigger>
    <Dropdown.Popover>
      <div class="px-3 pt-3 pb-1">
        <div class="flex items-center gap-2">
          <Avatar size="sm">
            <Avatar.Image
              alt="Jane"
              src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg"
            />
            <Avatar.Fallback :delay-ms="600">JD</Avatar.Fallback>
          </Avatar>
          <div class="flex flex-col gap-0">
            <p class="text-sm leading-5 font-medium">Jane Doe</p>
            <p class="text-xs leading-none text-muted">jane@example.com</p>
          </div>
        </div>
      </div>
      <Dropdown.Menu>
        <Dropdown.Item id="dashboard" text-value="Dashboard">
          <Label>Dashboard</Label>
        </Dropdown.Item>
        <Dropdown.Item id="profile" text-value="Profile">
          <Label>Profile</Label>
        </Dropdown.Item>
        <Dropdown.Item id="settings" text-value="Settings">
          <div class="flex w-full items-center justify-between gap-2">
            <Label>Settings</Label>
            <Gear class="size-3.5 text-muted" />
          </div>
        </Dropdown.Item>
        <Dropdown.Item id="new-project" text-value="New project">
          <div class="flex w-full items-center justify-between gap-2">
            <Label>Create Team</Label>
            <Persons class="size-3.5 text-muted" />
          </div>
        </Dropdown.Item>
        <Dropdown.Item id="logout" text-value="Logout" variant="danger">
          <div class="flex w-full items-center justify-between gap-2">
            <Label>Log Out</Label>
            <ArrowRightFromSquare class="size-3.5 text-danger" />
          </div>
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown.Popover>
  </Dropdown>
</template>
