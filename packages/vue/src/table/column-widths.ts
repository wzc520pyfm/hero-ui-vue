type FlexItem = {
  frozen: boolean;
  baseSize: number;
  targetMainSize: number;
  min: number;
  max: number;
  flex: number;
  violation: number;
};

/**
 * Distribute the available width across equal `1fr` columns using the CSS flex
 * grow algorithm from React Aria's `calculateColumnSizes`. Every column starts
 * with a zero base size and a flex grow factor of `1`, so only `minWidth`
 * constraints can freeze a column early.
 *
 * Unlike React Aria we intentionally skip `cascadeRounding`: hero-ui-vue
 * expects fractional pixel widths (e.g. `740 / 3`).
 */
export function distributeFlexColumnWidths(
  availableWidth: number,
  minWidths: number[],
): number[] {
  const items: FlexItem[] = minWidths.map((minWidth) => ({
    frozen: false,
    baseSize: 0,
    targetMainSize: 0,
    min: Math.max(0, minWidth || 0),
    max: Number.MAX_SAFE_INTEGER,
    flex: 1,
    violation: 0,
  }));

  let hasNonFrozenItems = items.length > 0;
  while (hasNonFrozenItems) {
    let usedWidth = 0;
    let flexFactors = 0;
    for (const item of items) {
      if (item.frozen) {
        usedWidth += item.targetMainSize;
      } else {
        usedWidth += item.baseSize;
        flexFactors += item.flex;
      }
    }

    const remainingFreeSpace = availableWidth - usedWidth;
    for (const item of items) {
      if (item.frozen) continue;
      const ratio = flexFactors > 0 ? item.flex / flexFactors : 0;
      item.targetMainSize = item.baseSize + ratio * remainingFreeSpace;
    }

    let totalViolation = 0;
    for (const item of items) {
      if (item.frozen) continue;
      const clamped = Math.max(item.min, Math.min(item.targetMainSize, item.max));
      item.violation = clamped - item.targetMainSize;
      item.targetMainSize = clamped;
      totalViolation += item.violation;
    }

    hasNonFrozenItems = false;
    for (const item of items) {
      if (totalViolation === 0 || Math.sign(totalViolation) === Math.sign(item.violation)) {
        item.frozen = true;
      } else if (!item.frozen) {
        hasNonFrozenItems = true;
      }
    }
  }

  return items.map((item) => item.targetMainSize);
}
