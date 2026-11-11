import { Comment, Fragment, Text, cloneVNode, h, type VNode } from "vue";

/** Flatten Vue slot fragments so "direct children" matches official React Children.map. */
export function flattenVNodes(nodes: VNode[] | undefined): VNode[] {
  if (!nodes) return [];
  const out: VNode[] = [];
  for (const node of nodes) {
    if (!node || node.type === Comment) continue;
    if (node.type === Text) {
      if (String(node.children ?? "").trim()) out.push(node);
      continue;
    }
    if (node.type === Fragment) {
      const children = node.children;
      if (Array.isArray(children)) out.push(...flattenVNodes(children as VNode[]));
      continue;
    }
    out.push(node);
  }
  return out;
}

/** Mark only the flattened direct child VNodes with an internal flag prop. */
export function markDirectChildren(
  nodes: VNode[] | undefined,
  flag: string,
  value: boolean | string = true,
): VNode[] {
  return flattenVNodes(nodes).map((node) => {
    if (typeof node.type === "string" || node.type === Text) return node;
    return cloneVNode(node, { [flag]: value });
  });
}

/** Wrap leftover plain-text slot nodes in a label component, matching official Chip/Badge. */
export function wrapPlainText(nodes: VNode[] | undefined, Label: unknown): VNode[] {
  if (!nodes) return [];
  const out: VNode[] = [];
  for (const node of nodes) {
    if (node.type === Comment) continue;
    if (node.type === Text) {
      const text = String(node.children ?? "");
      if (text.trim()) out.push(h(Label as never, null, () => text));
      continue;
    }
    if (node.type === Fragment) {
      const children = node.children;
      if (Array.isArray(children)) out.push(...wrapPlainText(children as VNode[], Label));
      continue;
    }
    out.push(node);
  }
  return out;
}
