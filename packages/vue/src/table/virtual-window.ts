import { DEFAULT_TABLE_LAYOUT, type TableLayoutOptions } from "./context";

export type ResolvedTableLayoutOptions = {
  rowHeight: number;
  headingHeight: number;
  loaderHeight: number;
  dropIndicatorThickness: number;
  gap: number;
  padding: number;
};

export type TableVirtualWindow = {
  start: number;
  end: number;
  top: number;
  bottom: number;
  rowHeight: number;
  headingHeight: number;
  stride: number;
  padding: number;
};

/** Resolve documented TableLayout options, using estimated* as fallbacks for fixed heights. */
export function resolveTableLayoutOptions(
  options: TableLayoutOptions = {},
): ResolvedTableLayoutOptions {
  return {
    rowHeight: options.rowHeight ?? options.estimatedRowHeight ?? DEFAULT_TABLE_LAYOUT.rowHeight,
    headingHeight:
      options.headingHeight ?? options.estimatedHeadingHeight ?? DEFAULT_TABLE_LAYOUT.headingHeight,
    loaderHeight: options.loaderHeight ?? DEFAULT_TABLE_LAYOUT.loaderHeight,
    dropIndicatorThickness:
      options.dropIndicatorThickness ?? DEFAULT_TABLE_LAYOUT.dropIndicatorThickness,
    gap: options.gap ?? DEFAULT_TABLE_LAYOUT.gap,
    padding: options.padding ?? DEFAULT_TABLE_LAYOUT.padding,
  };
}

/**
 * Compute the visible body-row window for official fixed-row-height TableLayout.
 * `headingHeight` and `padding` offset the start of the row list; `gap` is added
 * to each row's stride. `loaderHeight` stays out of the stride (loaders are sibling
 * sentinels). An active drop indicator adds `dropIndicatorThickness` to the spacer
 * on the side of the window it occupies. A gap inside the window is rendered by
 * the target row, so the spacers stay unchanged.
 */
export function computeTableWindow(args: {
  scrollTop: number;
  viewportHeight: number;
  itemCount: number;
  options?: TableLayoutOptions;
  overscan?: number;
  /**
   * Active between-row indicator. `gap` is the insertion index: `0` is before the
   * first row and `itemCount` is after the last row.
   */
  dropIndicator?: { gap: number; thickness: number } | null;
}): TableVirtualWindow {
  const resolved = resolveTableLayoutOptions(args.options);
  const { rowHeight, headingHeight, gap, padding } = resolved;
  const stride = rowHeight + gap;
  const origin = padding + headingHeight;
  const overscan = args.overscan ?? 5;
  const viewport = args.viewportHeight || 480;
  const firstVisible = Math.max(0, Math.floor((args.scrollTop - origin) / stride));
  const start = Math.max(0, firstVisible - overscan);
  const visible = Math.ceil(viewport / stride) + overscan * 2;
  const end = Math.min(args.itemCount, start + visible);
  let top = start * stride;
  let bottom = Math.max(0, (args.itemCount - end) * stride + padding);
  const indicator = args.dropIndicator;
  if (indicator && indicator.thickness > 0) {
    if (indicator.gap < start) top += indicator.thickness;
    else if (indicator.gap > end) bottom += indicator.thickness;
  }
  return {
    start,
    end,
    top,
    bottom,
    rowHeight,
    headingHeight,
    stride,
    padding,
  };
}
