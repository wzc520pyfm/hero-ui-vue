import { describe, expect, it } from "vitest";
import { toHeroDataAttrs } from "./attributes";
import { usePresenceState } from "./composables/usePresenceState";
import { useSelectable } from "./composables/useSelectable";
import { useInvalid } from "./composables/useInvalid";
import { usePlacement } from "./composables/usePlacement";

describe("toHeroDataAttrs", () => {
  it("omits flags that are false or missing", () => {
    expect(toHeroDataAttrs({})).toEqual({});
    expect(
      toHeroDataAttrs({
        pressed: false,
        hovered: false,
        selected: false,
        entering: false,
        exiting: false,
        invalid: false,
        open: false,
        expanded: false,
        placement: null,
        slot: "",
      }),
    ).toEqual({});
  });

  it("emits official true-valued attributes and string slots", () => {
    expect(
      toHeroDataAttrs({
        slot: "button",
        pressed: true,
        hovered: true,
        focused: true,
        focusVisible: true,
        focusWithin: true,
        disabled: true,
        pending: true,
        selected: true,
        entering: true,
        exiting: true,
        invalid: true,
        open: true,
        expanded: true,
        placement: "bottom",
      }),
    ).toEqual({
      "data-slot": "button",
      "data-pressed": "true",
      "data-hovered": "true",
      "data-focused": "true",
      "data-focus-visible": "true",
      "data-focus-within": "true",
      "data-disabled": "true",
      "data-pending": "true",
      "data-selected": "true",
      "data-entering": "true",
      "data-exiting": "true",
      "data-invalid": "true",
      "data-open": "true",
      "data-expanded": "true",
      "data-placement": "bottom",
    });
  });
});

describe("future-facing helpers", () => {
  it("useSelectable emits data-selected only when selected", async () => {
    const { selectedAttrs } = useSelectable({ isSelected: true });
    expect(selectedAttrs.value).toEqual({ "data-selected": "true" });
    const off = useSelectable({ isSelected: false });
    expect(off.selectedAttrs.value).toEqual({});
  });

  it("usePresenceState emits entering / exiting by phase", () => {
    const { presenceAttrs } = usePresenceState();
    expect(presenceAttrs("entering")).toEqual({ "data-entering": "true" });
    expect(presenceAttrs("exiting")).toEqual({ "data-exiting": "true" });
    expect(presenceAttrs("idle")).toEqual({});
  });

  it("useInvalid and usePlacement emit their attributes", () => {
    expect(useInvalid({ isInvalid: true }).invalidAttrs.value).toEqual({
      "data-invalid": "true",
    });
    expect(usePlacement({ placement: "top start" }).placementAttrs.value).toEqual({
      "data-placement": "top start",
    });
  });
});
