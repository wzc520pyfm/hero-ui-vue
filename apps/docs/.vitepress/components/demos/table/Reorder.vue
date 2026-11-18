<script setup lang="ts">
import { ref } from "vue";
import { Button, Table, useDragAndDrop, type Key } from "@hero-ui-vue/vue";

type FileRow = {
  id: number;
  name: string;
  type: string;
  date: string;
};

const items = ref<FileRow[]>([
  { id: 1, name: "Games", date: "6/7/2020", type: "File folder" },
  { id: 2, name: "Program Files", date: "4/7/2021", type: "File folder" },
  { id: 3, name: "bootmgr", date: "11/20/2010", type: "System file" },
  { id: 4, name: "log.txt", date: "1/18/2016", type: "Text Document" },
]);

function reorder(keys: Set<Key>, targetKey: Key, position: "before" | "after") {
  const moving = items.value.filter((item) => keys.has(item.id));
  const rest = items.value.filter((item) => !keys.has(item.id));
  let index = rest.findIndex((item) => item.id === targetKey);
  if (index < 0) return;
  if (position === "after") index += 1;
  items.value = [...rest.slice(0, index), ...moving, ...rest.slice(index)];
}

const { dragAndDropHooks } = useDragAndDrop({
  getItems(keys) {
    return [...keys].map((key) => ({
      "text/plain": items.value.find((item) => item.id === key)?.name ?? String(key),
    }));
  },
  onReorder(event) {
    reorder(event.keys, event.target.key, event.target.dropPosition);
  },
});
</script>

<template>
  <Table>
    <Table.ScrollContainer>
      <Table.Content aria-label="Files" selection-mode="multiple" :drag-and-drop-hooks="dragAndDropHooks">
        <Table.Header>
          <Table.Column id="drag" />
          <Table.Column id="name" is-row-header>Name</Table.Column>
          <Table.Column id="type">Type</Table.Column>
          <Table.Column id="date">Date Modified</Table.Column>
        </Table.Header>
        <Table.Body :items="items">
          <template #default="item">
            <Table.Row :id="item.id" :text-value="item.name">
              <Table.Cell>
                <Button slot="drag" variant="ghost" size="sm" is-icon-only :aria-label="`Reorder ${item.name}`">
                  ≡
                </Button>
              </Table.Cell>
              <Table.Cell>{{ item.name }}</Table.Cell>
              <Table.Cell>{{ item.type }}</Table.Cell>
              <Table.Cell>{{ item.date }}</Table.Cell>
            </Table.Row>
          </template>
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
</template>
