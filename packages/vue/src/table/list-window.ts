export const DEFAULT_LIST_ROW_HEIGHT = 48;

export type ListLayoutOptions = {
  rowHeight?: number;
  estimatedRowHeight?: number;
  /**
   * Fixed height of a section `Header` inside a `ListLayout` virtualizer.
   * `estimatedHeadingHeight` is used when `headingHeight` is omitted.
   * Both fall back to the resolved row height. The item window stays a flat
   * row list: section headers are not interleaved into the item stride.
   */
  headingHeight?: number;
  estimatedHeadingHeight?: number;
  /** Height of `ListBox.LoadMoreItem` inside a `ListLayout` virtualizer. */
  loaderHeight?: number;
  padding?: number;
  gap?: number;
};

export type ListVirtualWindow = {
  start: number;
  end: number;
  top: number;
  bottom: number;
  rowHeight: number;
  stride: number;
  padding: number;
};

/** Resolve documented ListLayout options. `estimatedRowHeight` fills in a missing `rowHeight`. */
export function resolveListLayoutOptions(options: ListLayoutOptions = {}) {
  const rowHeight = options.rowHeight ?? options.estimatedRowHeight ?? DEFAULT_LIST_ROW_HEIGHT;
  return {
    rowHeight,
    headingHeight: options.headingHeight ?? options.estimatedHeadingHeight ?? rowHeight,
    loaderHeight: options.loaderHeight ?? rowHeight,
    padding: options.padding ?? 0,
    gap: options.gap ?? 0,
  };
}

/**
 * Visible row window for a fixed-height list.
 * `padding` offsets both ends. `gap` is added to the stride.
 * A scroll offset past the last row stays clamped on the tail.
 */
export function computeListWindow(args: {
  scrollTop: number;
  viewportHeight: number;
  itemCount: number;
  options?: ListLayoutOptions;
  overscan?: number;
}): ListVirtualWindow {
  const resolved = resolveListLayoutOptions(args.options);
  const { rowHeight, padding, gap } = resolved;
  const stride = Math.max(1, rowHeight + gap);
  const viewport = args.viewportHeight || 320;
  const overscan = args.overscan ?? 5;
  const maxIndex = Math.max(0, args.itemCount - 1);
  const firstVisible =
    args.itemCount === 0
      ? 0
      : Math.min(maxIndex, Math.max(0, Math.floor((args.scrollTop - padding) / stride)));
  const start = Math.max(0, firstVisible - overscan);
  const visible = Math.ceil(viewport / stride) + overscan * 2;
  const end = Math.min(args.itemCount, start + visible);
  const top = padding + start * stride;
  const bottom = Math.max(0, (args.itemCount - end) * stride + padding);
  return { start, end, top, bottom, rowHeight, stride, padding };
}
