<script setup lang="ts">
import { computed, ref } from "vue";
import {
  Avatar,
  Button,
  Checkbox,
  Chip,
  Table,
  type Selection,
  type SortDescriptor,
} from "@hero-ui-vue/vue";
import { Copy, Eye, TrashBin } from "../../icons";
import { PencilIcon } from "../gravity-icons";

interface User {
  id: number;
  name: string;
  image_url: string;
  role: string;
  status: "在职" | "未激活" | "休假";
  email: string;
}

const statusColorMap: Record<string, "success" | "danger" | "warning"> = {
  休假: "warning",
  在职: "success",
  未激活: "danger",
};

const users: User[] = [
  {
    email: "kate@acme.com",
    id: 4586932,
    image_url: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg",
    name: "Kate Moore",
    role: "首席执行官",
    status: "在职",
  },
  {
    email: "john@acme.com",
    id: 5273849,
    image_url: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg",
    name: "John Smith",
    role: "首席技术官",
    status: "在职",
  },
  {
    email: "sara@acme.com",
    id: 7492836,
    image_url: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg",
    name: "Sara Johnson",
    role: "首席营销官",
    status: "休假",
  },
  {
    email: "michael@acme.com",
    id: 8293746,
    image_url: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg",
    name: "Michael Brown",
    role: "首席财务官",
    status: "在职",
  },
  {
    email: "emily@acme.com",
    id: 1234567,
    image_url: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg",
    name: "Emily Davis",
    role: "产品经理",
    status: "未激活",
  },
];

const selectedKeys = ref<Selection>(new Set());
const sortDescriptor = ref<SortDescriptor>({ column: "name", direction: "ascending" });

const sortedUsers = computed(() => {
  return [...users].sort((a, b) => {
    const col = sortDescriptor.value.column as keyof User;
    const first = String(a[col]);
    const second = String(b[col]);
    let cmp = first.localeCompare(second);
    if (sortDescriptor.value.direction === "descending") cmp *= -1;
    return cmp;
  });
});

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("");
}
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content
        aria-label="自定义单元格表格"
        class="min-w-[800px]"
        selection-mode="multiple"
        v-model:selected-keys="selectedKeys"
        v-model:sort-descriptor="sortDescriptor"
      >
        <Table.Header>
          <Table.Column class="pe-0">
            <Checkbox aria-label="全选" slot="selection">
              <Checkbox.Content>
                <Checkbox.Control>
                  <Checkbox.Indicator />
                </Checkbox.Control>
              </Checkbox.Content>
            </Checkbox>
          </Table.Column>
          <Table.Column allows-sorting is-row-header class="after:hidden" id="id">
            <template #default="{ sortDirection }">
              <Table.SortableColumnHeader :sort-direction="sortDirection">
                员工 ID
              </Table.SortableColumnHeader>
            </template>
          </Table.Column>
          <Table.Column allows-sorting id="name">
            <template #default="{ sortDirection }">
              <Table.SortableColumnHeader :sort-direction="sortDirection">
                成员
              </Table.SortableColumnHeader>
            </template>
          </Table.Column>
          <Table.Column allows-sorting id="role">
            <template #default="{ sortDirection }">
              <Table.SortableColumnHeader :sort-direction="sortDirection">
                角色
              </Table.SortableColumnHeader>
            </template>
          </Table.Column>
          <Table.Column allows-sorting id="status">
            <template #default="{ sortDirection }">
              <Table.SortableColumnHeader :sort-direction="sortDirection">
                状态
              </Table.SortableColumnHeader>
            </template>
          </Table.Column>
          <Table.Column class="text-end">操作</Table.Column>
        </Table.Header>
        <Table.Body :items="sortedUsers">
          <template #default="user">
            <Table.Row :id="user.id" :text-value="user.name">
              <Table.Cell class="pe-0">
                <Checkbox :aria-label="`选择 ${user.name}`" slot="selection" variant="secondary">
                  <Checkbox.Content>
                    <Checkbox.Control>
                      <Checkbox.Indicator />
                    </Checkbox.Control>
                  </Checkbox.Content>
                </Checkbox>
              </Table.Cell>
              <Table.Cell class="font-medium">
                <div class="flex items-center gap-2">
                  #{{ user.id.toString() }}
                  <Button is-icon-only :aria-label="`复制 ID #${user.id}`" size="sm" variant="ghost">
                    <Copy class="size-4 text-muted" />
                  </Button>
                </div>
              </Table.Cell>
              <Table.Cell>
                <div class="flex items-center gap-3">
                  <Avatar size="sm">
                    <Avatar.Image :src="user.image_url" />
                    <Avatar.Fallback>{{ initials(user.name) }}</Avatar.Fallback>
                  </Avatar>
                  <div class="flex flex-col">
                    <span class="text-xs">{{ user.name }}</span>
                    <span class="text-xs text-muted">{{ user.email }}</span>
                  </div>
                </div>
              </Table.Cell>
              <Table.Cell class="min-w-52">{{ user.role }}</Table.Cell>
              <Table.Cell class="min-w-25">
                <Chip :color="statusColorMap[user.status]" size="sm" variant="soft">
                  {{ user.status }}
                </Chip>
              </Table.Cell>
              <Table.Cell>
                <div class="flex items-center gap-1">
                  <Button is-icon-only :aria-label="`查看 ${user.name}`" size="sm" variant="tertiary">
                    <Eye class="size-4" />
                  </Button>
                  <Button is-icon-only :aria-label="`编辑 ${user.name}`" size="sm" variant="tertiary">
                    <PencilIcon class="size-4" />
                  </Button>
                  <Button
                    is-icon-only
                    :aria-label="`删除 ${user.name}`"
                    size="sm"
                    variant="danger-soft"
                  >
                    <TrashBin class="size-4" />
                  </Button>
                </div>
              </Table.Cell>
            </Table.Row>
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
