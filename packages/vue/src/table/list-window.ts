export const DEFAULT_LIST_ROW_HEIGHT = 48;
export const DEFAULT_LIST_HEADING_HEIGHT = 48;
/** Used when the scrollport has not reported a client height yet (happy-dom, first paint). */
export const DEFAULT_LIST_VIEWPORT = 320;
export const DEFAULT_LIST_OVERSCAN = 5;

export type ListLayoutOptions = {
  rowHeight?: number;
  estimatedRowHeight?: number;
  /**
   * Fixed height of a section `Header` inside a `ListLayout` virtualizer.
   * Official ListLayout defaults this to 48. It does not follow `rowHeight`.
   * `estimatedHeadingHeight` is used when `headingHeight` is omitted.
   */
  headingHeight?: number;
  estimatedHeadingHeight?: number;
  /** Height of a loading `ListBox.LoadMoreItem`. A loader that is not loading takes no height. */
  loaderHeight?: number;
  padding?: number;
  gap?: number;
  /**
   * Official ListLayout default is 2. HeroUI 3.2.8 documents the field and does not
   * ship a ListBox drop indicator, so the list window does not read it.
   */
  dropIndicatorThickness?: number;
};

export type ListVirtualWindow = {
  start: number;
  end: number;
  top: number;
  bottom: number;
  rowHeight: number;
  stride: number;
  padding: number;
  contentHeight: number;
};

export type PlacedListEntries = {
  y: number[];
  contentHeight: number;
};

/**
 * Stack rows the way React Aria `ListLayout` does: `padding` on both ends,
 * `gap` between rows, and no gap after the last row.
 */
export function placeListEntries(
  heights: readonly number[],
  padding = 0,
  gap = 0,
): PlacedListEntries {
  const y: number[] = [];
  let cursor = padding;
  for (let index = 0; index < heights.length; index += 1) {
    y.push(cursor);
    cursor += heights[index] ?? 0;
    if (index < heights.length - 1) cursor += gap;
  }
  return {
    y,
    contentHeight: heights.length === 0 ? 0 : cursor + padding,
  };
}

/** Resolve documented ListLayout options. `estimatedRowHeight` fills in a missing `rowHeight`. */
export function resolveListLayoutOptions(options: ListLayoutOptions = {}) {
  const rowHeight = options.rowHeight ?? options.estimatedRowHeight ?? DEFAULT_LIST_ROW_HEIGHT;
  return {
    rowHeight,
    headingHeight:
      options.headingHeight ?? options.estimatedHeadingHeight ?? DEFAULT_LIST_HEADING_HEIGHT,
    loaderHeight: options.loaderHeight ?? rowHeight,
    padding: options.padding ?? 0,
    gap: options.gap ?? 0,
  };
}

/**
 * Visible row window for a fixed-height list.
 * `padding` offsets both ends. `gap` is added to the stride between rows.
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
  const viewport = args.viewportHeight || DEFAULT_LIST_VIEWPORT;
  const overscan = args.overscan ?? DEFAULT_LIST_OVERSCAN;
  const maxIndex = Math.max(0, args.itemCount - 1);
  const firstVisible =
    args.itemCount === 0
      ? 0
      : Math.min(maxIndex, Math.max(0, Math.floor((args.scrollTop - padding) / stride)));
  const start = Math.max(0, firstVisible - overscan);
  const visible = Math.ceil(viewport / stride) + overscan * 2;
  const end = Math.min(args.itemCount, start + visible);
  const top = padding + start * stride;
  const contentHeight =
    args.itemCount === 0 ? 0 : padding + Math.max(0, args.itemCount - 1) * stride + rowHeight + padding;
  const bottom = Math.max(0, contentHeight - (padding + end * stride));
  return { start, end, top, bottom, rowHeight, stride, padding, contentHeight };
}
