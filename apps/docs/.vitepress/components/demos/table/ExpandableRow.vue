<script lang="ts">
import { defineComponent, h, type PropType } from "vue";
import { Button, Table } from "@hero-ui-vue/vue";

export type FileRow = {
  id: string;
  title: string;
  type: string;
  date: string;
  children: FileRow[];
};

export default defineComponent({
  name: "ExpandableRow",
  props: { item: { type: Object as PropType<FileRow>, required: true } },
  setup(props) {
    const renderRow = (item: FileRow) =>
      h(Table.Row, { id: item.id, textValue: item.title }, () => [
        h(
          Table.Cell,
          { textValue: item.title },
          {
            default: (slot: {
              hasChildItems: boolean;
              isDisabled: boolean;
              isExpanded: boolean;
              isTreeColumn: boolean;
            }) =>
              h("span", { class: "flex items-center gap-1" }, [
                slot.hasChildItems && slot.isTreeColumn
                  ? h(
                      Button,
                      {
                        isIconOnly: true,
                        "aria-label": "Toggle row",
                        isDisabled: slot.isDisabled,
                        size: "sm",
                        slot: "chevron",
                        variant: "ghost",
                      },
                      () =>
                        h(
                          "span",
                          {
                            class: slot.isExpanded ? "inline-block rotate-90" : "inline-block",
                            "aria-hidden": "true",
                          },
                          "›",
                        ),
                    )
                  : null,
                h("span", item.title),
              ]),
          },
        ),
        h(Table.Cell, null, () => item.type),
        h(Table.Cell, null, () => item.date),
        h(Table.Collection, { items: item.children }, { default: (child: FileRow) => renderRow(child) }),
      ]);
    return () => renderRow(props.item);
  },
});
</script>
