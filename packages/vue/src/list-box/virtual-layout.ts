import { Comment, Fragment, Text, h, type VNode } from "vue";
import {
  DEFAULT_LIST_OVERSCAN,
  DEFAULT_LIST_VIEWPORT,
  placeListEntries,
  resolveListLayoutOptions,
  type ListLayoutOptions,
} from "../table/list-window";

export type VirtualListParts = {
  item: object;
  section: object;
  collection: object;
  loader: object;
  header: object;
};

export type VirtualListInput = {
  items?: readonly unknown[];
  renderItem?: (props: { item: unknown; index: number }) => unknown;
  staticChildren?: unknown;
  scrollTop: number;
  viewportHeight: number;
  options?: ListLayoutOptions;
  overscan?: number;
  parts: VirtualListParts;
};

type Entry = {
  kind: "item" | "header" | "loader";
  height: number;
  section: number;
  materialize: (relativeTop: number, absoluteY: number) => VNode | null;
};

type SectionRec = {
  type: VNode["type"];
  props: VNode["props"];
  start: number;
  end: number;
};

/**
 * Build the visible ListLayout tree.
 * Flat `items` stay lazy. Section headers, rows, and loaders share one y-axis,
 * matching React Aria's ListLayout (headers use `headingHeight`, default 48).
 * Each visible node is a presentation wrapper with the layout rect. The item
 * keeps its CSS box, matching VirtualizerItem (`allowOverflow`, so the focus
 * ring is not clipped by the row).
 */
export function buildVirtualList(input: VirtualListInput): { contentHeight: number; nodes: VNode[] } {
  const resolved = resolveListLayoutOptions(input.options);
  const entries: Entry[] = [];
  const sections: SectionRec[] = [];

  const walk = (source: unknown, section: number) => {
    for (const vnode of asVNodes(source)) {
      if (vnode.type === input.parts.section) {
        const record: SectionRec = {
          type: vnode.type,
          props: vnode.props,
          start: entries.length,
          end: entries.length,
        };
        const sectionIndex = sections.length;
        sections.push(record);
        walk(callSlot(vnode.children), sectionIndex);
        record.end = entries.length;
        continue;
      }
      if (vnode.type === input.parts.collection) {
        addCollection(vnode, section);
        continue;
      }
      if (vnode.type === input.parts.header) {
        pushLeaf(vnode, "header", resolved.headingHeight, section);
        continue;
      }
      if (vnode.type === input.parts.loader) {
        const loading = Boolean(vnode.props?.isLoading);
        pushLeaf(vnode, "loader", loading ? resolved.loaderHeight : 0, section);
        continue;
      }
      if (vnode.type === input.parts.item) {
        pushLeaf(vnode, "item", resolved.rowHeight, section);
        continue;
      }
      pushLeaf(vnode, "item", resolved.rowHeight, section);
    }
  };

  const pushLeaf = (vnode: VNode, kind: Entry["kind"], height: number, section: number) => {
    const index = entries.length;
    entries.push({
      kind,
      height,
      section,
      materialize: (top, absoluteY) =>
        renderLeaf(vnode, top, height, `${kind}-${index}`, resolved.padding, absoluteY),
    });
  };

  const addCollection = (vnode: VNode, section: number) => {
    const items = Array.isArray(vnode.props?.items) ? (vnode.props.items as readonly unknown[]) : [];
    if (items.length === 0) return;
    const probe = asVNodes(callSlot(vnode.children, { item: items[0], index: 0 }));
    if (probe.length === 1 && probe[0]?.type === input.parts.item) {
      for (let index = 0; index < items.length; index += 1) {
        const item = items[index];
        const keyIndex = entries.length;
        entries.push({
          kind: "item",
          height: resolved.rowHeight,
          section,
          materialize: (top, absoluteY) => {
            const rendered = asVNodes(callSlot(vnode.children, { item, index }));
            const node = rendered[0];
            if (!node) return null;
            return renderLeaf(
              node,
              top,
              resolved.rowHeight,
              nodeKey(node, `item-${keyIndex}`),
              resolved.padding,
              absoluteY,
            );
          },
        });
      }
      return;
    }
    items.forEach((item, index) => {
      walk(callSlot(vnode.children, { item, index }), section);
    });
  };

  if (input.items && input.renderItem) {
    const probe =
      input.items.length > 0
        ? asVNodes(input.renderItem({ item: input.items[0], index: 0 }))
        : [];
    if (probe.length === 1 && probe[0]?.type === input.parts.item) {
      for (let index = 0; index < input.items.length; index += 1) {
        const item = input.items[index];
        const renderItem = input.renderItem;
        const keyIndex = entries.length;
        entries.push({
          kind: "item",
          height: resolved.rowHeight,
          section: -1,
          materialize: (top, absoluteY) => {
            const rendered = asVNodes(renderItem({ item, index }));
            const node = rendered[0];
            if (!node) return null;
            return renderLeaf(
              node,
              top,
              resolved.rowHeight,
              nodeKey(node, `item-${keyIndex}`),
              resolved.padding,
              absoluteY,
            );
          },
        });
      }
    } else {
      input.items.forEach((item, index) => {
        walk(input.renderItem?.({ item, index }), -1);
      });
    }
  } else {
    walk(input.staticChildren, -1);
  }

  const placed = placeListEntries(
    entries.map((entry) => entry.height),
    resolved.padding,
    resolved.gap,
  );
  const viewport = input.viewportHeight || DEFAULT_LIST_VIEWPORT;
  const overscanPx = (input.overscan ?? DEFAULT_LIST_OVERSCAN) * Math.max(1, resolved.rowHeight + resolved.gap);
  const viewStart = input.scrollTop - overscanPx;
  const viewEnd = input.scrollTop + viewport + overscanPx;

  const visible = (index: number) => {
    const entry = entries[index];
    if (!entry) return false;
    if (entry.kind === "loader") return true;
    const y = placed.y[index] ?? 0;
    return y + entry.height > viewStart && y < viewEnd;
  };

  const emit = (start: number, end: number, parent: number, origin: number): VNode[] => {
    const nodes: VNode[] = [];
    let index = start;
    while (index < end) {
      const entry = entries[index];
      if (!entry) break;
      if (entry.section !== parent) {
        const section = sections[entry.section];
        if (!section) {
          index += 1;
          continue;
        }
        const originY = placed.y[section.start] ?? 0;
        const children = emit(section.start, section.end, entry.section, originY);
        if (children.length > 0) {
          const last = section.end - 1;
          const height =
            section.end > section.start
              ? (placed.y[last] ?? 0) + (entries[last]?.height ?? 0) - originY
              : 0;
          nodes.push(renderSection(section, children, originY - origin, height, entry.section, originY));
        }
        index = section.end;
        continue;
      }
      if (visible(index)) {
        const absoluteY = placed.y[index] ?? 0;
        const node = entry.materialize(absoluteY - origin, absoluteY);
        if (node) nodes.push(node);
      }
      index += 1;
    }
    return nodes;
  };

  return {
    contentHeight: placed.contentHeight,
    nodes: emit(0, entries.length, -1, 0),
  };
}

function renderSection(
  section: SectionRec,
  children: VNode[],
  top: number,
  height: number,
  index: number,
  absoluteY: number,
): VNode {
  const props = { ...(section.props ?? {}) };
  const key = sectionKey(section, index);
  return h(
    "div",
    {
      ...layoutBox(top, height, 0, absoluteY),
      key,
    },
    [
      h(section.type as object, { ...props, key }, () => children),
    ],
  );
}

function renderLeaf(
  vnode: VNode,
  top: number,
  height: number,
  key: string | number,
  padding: number,
  absoluteY: number,
): VNode {
  const props = { ...(vnode.props ?? {}) };
  const nodeKey = vnode.key ?? props.id ?? key;
  return h(
    "div",
    {
      ...layoutBox(top, height, padding, absoluteY),
      key: nodeKey,
    },
    [
      h(
        vnode.type as object,
        {
          ...props,
          key: nodeKey,
          ...layoutSignal(absoluteY, height),
        },
        vnode.children as VNode["children"],
      ),
    ],
  );
}

/**
 * React Aria `layoutInfoToStyle` for ListLayout.
 * `buildChild` sets `allowOverflow`, so the wrapper is `overflow: visible`
 * and the focus ring is not clipped to the slot. `contain` matches VirtualizerItem.
 */
function layoutBox(top: number, height: number, inset: number, absoluteY: number) {
  return {
    role: "presentation" as const,
    "data-layout-y": String(absoluteY),
    "data-layout-height": String(height),
    style: {
      position: "absolute",
      top: `${top}px`,
      left: inset ? `${inset}px` : "0px",
      width: inset ? `calc(100% - ${inset * 2}px)` : "100%",
      height: `${height}px`,
      boxSizing: "border-box",
      overflow: "visible",
      contain: "size layout style",
    },
  };
}

/** Tells the inner component the wrapper owns the slot, so CSS sizing stays on the item. */
function layoutSignal(absoluteY: number, height: number) {
  return {
    "data-layout-y": String(absoluteY),
    "data-layout-height": String(height),
  };
}

function sectionKey(section: SectionRec, index: number): string | number {
  const id = section.props && "id" in section.props ? section.props.id : undefined;
  return id ?? `section-${index}`;
}

function nodeKey(vnode: VNode, fallback: string): string | number {
  const id = vnode.props && "id" in vnode.props ? vnode.props.id : undefined;
  return vnode.key ?? (id as string | number | undefined) ?? fallback;
}

function plainStyle(style: unknown): Record<string, unknown> | null {
  if (!style || typeof style !== "object" || Array.isArray(style)) return null;
  return style as Record<string, unknown>;
}

function asVNodes(input: unknown): VNode[] {
  if (input == null || typeof input === "boolean" || typeof input === "string" || typeof input === "number") {
    return [];
  }
  if (Array.isArray(input)) return input.flatMap(asVNodes);
  if (typeof input !== "object") return [];
  const vnode = input as VNode;
  if (vnode.type === Comment || vnode.type === Text || vnode.type === Fragment) {
    return asVNodes(vnode.children);
  }
  if (!vnode.type) return [];
  return [vnode];
}

function callSlot(children: unknown, props?: unknown): unknown {
  if (typeof children === "function") return (children as (slotProps?: unknown) => unknown)(props);
  if (Array.isArray(children)) return children;
  if (children && typeof children === "object") {
    const slots = children as { default?: (slotProps?: unknown) => unknown };
    if (typeof slots.default === "function") return slots.default(props);
  }
  return null;
}
