<script lang="ts">
import { defineComponent, h, type PropType } from "vue";
import { Button, Table } from "@hero-ui-vue/vue";
import { ChevronRight } from "../../icons";

export type FileRow = {
  id: string;
  title: string;
  type: string;
  date: string;
  children: FileRow[];
};

export default defineComponent({
  name: "ExpandableRow",
  props: {
    item: { type: Object as PropType<FileRow>, required: true },
    toggleAriaLabel: { type: String, default: "Toggle row" },
  },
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
                        "aria-label": props.toggleAriaLabel,
                        isDisabled: slot.isDisabled,
                        size: "sm",
                        slot: "chevron",
                        variant: "ghost",
                      },
                      () =>
                        h(ChevronRight, {
                          "aria-hidden": "true",
                          class: [
                            "size-4 text-muted transition-transform duration-150",
                            slot.isExpanded ? "rotate-90" : "rtl:rotate-180",
                          ],
                        }),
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
