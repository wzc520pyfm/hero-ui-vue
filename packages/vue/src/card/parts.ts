import { computed, defineComponent, h, inject, useAttrs, type ConcreteComponent } from "vue";
import { BehaviorElement } from "@hero-ui-vue/behavior";
import { cardVariants } from "@heroui/styles";
import { normalizeClass, omitClass } from "../utils/class-name";
import { cardContextKey, type CardSlots } from "./context";

function createCardPart(
  name: string,
  as: string,
  slotName: keyof CardSlots,
  dataSlot: string,
): ConcreteComponent {
  return defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { slots }) {
      const attrs = useAttrs();
      const ctx = inject(cardContextKey, null);
      const className = computed(() => {
        const variantSlots = ctx?.slots.value ?? cardVariants();
        const slotFn = variantSlots[slotName];
        return slotFn({ class: normalizeClass(attrs.class) });
      });

      return () =>
        h(
          BehaviorElement,
          {
            ...omitClass(attrs as Record<string, unknown>),
            as,
            class: className.value,
            "data-slot": dataSlot,
          },
          () => slots.default?.(),
        );
    },
  });
}

export const CardHeader = createCardPart("HeroCardHeader", "div", "header", "card-header");
export const CardTitle = createCardPart("HeroCardTitle", "h3", "title", "card-title");
export const CardDescription = createCardPart(
  "HeroCardDescription",
  "p",
  "description",
  "card-description",
);
export const CardContent = createCardPart("HeroCardContent", "div", "content", "card-content");
export const CardFooter = createCardPart("HeroCardFooter", "div", "footer", "card-footer");
