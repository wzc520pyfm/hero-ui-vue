import { describe, expect, it } from "vitest";
import * as styles from "@heroui/styles";
import { tv } from "@heroui/styles";
import {
  badgeVariants,
  buttonGroupVariants,
  buttonVariants,
  calendarYearPickerVariants,
  cardVariants,
  checkboxVariants,
  chipVariants,
  colorInputGroupVariants,
  listboxItemVariants,
  listboxSectionVariants,
  listboxVariants,
  radioVariants,
  separatorVariants,
  switchVariants,
  tagVariants,
  toolbarVariants,
  tv as publicTv,
  cn,
  type ButtonVariants,
} from "@hero-ui-vue/vue";

describe("public *Variants re-exports", () => {
  it("re-exports every representative variants function from @heroui/styles", () => {
    const pairs: Array<[string, unknown, unknown]> = [
      ["buttonVariants", buttonVariants, styles.buttonVariants],
      ["buttonGroupVariants", buttonGroupVariants, styles.buttonGroupVariants],
      ["badgeVariants", badgeVariants, styles.badgeVariants],
      ["cardVariants", cardVariants, styles.cardVariants],
      ["checkboxVariants", checkboxVariants, styles.checkboxVariants],
      ["chipVariants", chipVariants, styles.chipVariants],
      ["colorInputGroupVariants", colorInputGroupVariants, styles.colorInputGroupVariants],
      ["listboxVariants", listboxVariants, styles.listboxVariants],
      ["listboxItemVariants", listboxItemVariants, styles.listboxItemVariants],
      ["listboxSectionVariants", listboxSectionVariants, styles.listboxSectionVariants],
      ["radioVariants", radioVariants, styles.radioVariants],
      ["separatorVariants", separatorVariants, styles.separatorVariants],
      ["switchVariants", switchVariants, styles.switchVariants],
      ["tagVariants", tagVariants, styles.tagVariants],
      ["toolbarVariants", toolbarVariants, styles.toolbarVariants],
      ["calendarYearPickerVariants", calendarYearPickerVariants, styles.calendarYearPickerVariants],
    ];
    for (const [name, actual, expected] of pairs) {
      expect(actual, name).toBe(expected);
    }
  });

  it("re-exports tv and cn from @heroui/styles", () => {
    expect(publicTv).toBe(styles.tv);
    expect(cn).toBe(styles.cn);
  });

  it("supports the official custom-variants extend pattern", () => {
    const myButtonVariants = tv({
      extend: buttonVariants,
      variants: {
        tone: {
          brand: "bg-brand",
        },
      },
    });
    const base = buttonVariants();
    const extended = myButtonVariants({ variant: "danger", size: "sm" });
    expect(extended).toContain("button--danger");
    expect(extended).toContain("button--sm");
    expect(typeof base).toBe("string");
    const toned = myButtonVariants({ tone: "brand" });
    expect(toned).toContain("bg-brand");
  });

  it("keeps the ButtonVariants type usable for slot props", () => {
    const props: ButtonVariants = { variant: "primary", size: "md" };
    expect(props.variant).toBe("primary");
  });
});
