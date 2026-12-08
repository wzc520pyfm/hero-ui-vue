<script setup lang="ts">
import { Header, Label, ListBox, Select, Separator } from "@hero-ui-vue/vue";
</script>
<template>
  <Select class="w-[256px]" placeholder="请选择国家">
    <Label>国家</Label>
    <Select.Trigger>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox>
            <ListBox.Section>
              <Header>北美洲</Header>
              <ListBox.Item id="usa" text-value="美国">
                美国
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="canada" text-value="加拿大">
                加拿大
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="mexico" text-value="墨西哥">
                墨西哥
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox.Section>
        <Separator />
            <ListBox.Section>
              <Header>欧洲</Header>
              <ListBox.Item id="uk" text-value="英国">
                英国
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="france" text-value="法国">
                法国
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="germany" text-value="德国">
                德国
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="spain" text-value="西班牙">
                西班牙
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="italy" text-value="意大利">
                意大利
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox.Section>
        <Separator />
            <ListBox.Section>
              <Header>亚洲</Header>
              <ListBox.Item id="japan" text-value="日本">
                日本
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="china" text-value="中国">
                中国
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="india" text-value="印度">
                印度
                <ListBox.ItemIndicator />
              </ListBox.Item>
              <ListBox.Item id="south-korea" text-value="韩国">
                韩国
                <ListBox.ItemIndicator />
              </ListBox.Item>
            </ListBox.Section>
      </ListBox>
    </Select.Popover>
  </Select>
</template>
