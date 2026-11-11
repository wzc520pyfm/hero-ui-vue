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
 * to each row's stride. `loaderHeight` / `dropIndicatorThickness` are not part of
 * this window (loaders are sibling sentinels; drop indicators are unused).
 */
export function computeTableWindow(args: {
  scrollTop: number;
  viewportHeight: number;
  itemCount: number;
  options?: TableLayoutOptions;
  overscan?: number;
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
  const top = start * stride;
  const bottom = Math.max(0, (args.itemCount - end) * stride + padding);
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
