export function isElementRtl(element: Element | null | undefined): boolean {
  if (!element || typeof getComputedStyle !== "function") return false;
  return getComputedStyle(element).direction === "rtl";
}
