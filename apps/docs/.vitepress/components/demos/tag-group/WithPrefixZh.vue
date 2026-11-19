<script setup lang="ts">
import { Avatar, Description, Label, Tag, TagGroup } from "@hero-ui-vue/vue";
import { PlanetEarthIcon, RocketIcon, ShoppingBagIcon, SquareArticleIcon } from "../gravity-icons";
</script>
<template>
  <div class="flex flex-col gap-8">
    <TagGroup selection-mode="single">
      <Label>带图标</Label>
      <TagGroup.List>
        <Tag><SquareArticleIcon /> News</Tag>
        <Tag><PlanetEarthIcon /> Travel</Tag>
        <Tag><RocketIcon /> Gaming</Tag>
        <Tag><ShoppingBagIcon /> Shopping</Tag>
      </TagGroup.List>
      <Description>带图标的标签</Description>
    </TagGroup>
    <TagGroup selection-mode="single">
      <Label>带头像</Label>
      <TagGroup.List>
        <Tag>
          <Avatar class="size-4">
            <Avatar.Image src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg" />
            <Avatar.Fallback>F</Avatar.Fallback>
          </Avatar>
          Fred
        </Tag>
        <Tag>
          <Avatar class="size-4">
            <Avatar.Image src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg" />
            <Avatar.Fallback>M</Avatar.Fallback>
          </Avatar>
          Michael
        </Tag>
        <Tag>
          <Avatar class="size-4">
            <Avatar.Image src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg" />
            <Avatar.Fallback>J</Avatar.Fallback>
          </Avatar>
          Jane
        </Tag>
      </TagGroup.List>
      <Description>带头像的标签</Description>
    </TagGroup>
  </div>
</template>
