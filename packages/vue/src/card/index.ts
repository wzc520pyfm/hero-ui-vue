import { CardRoot } from "./Card";
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./parts";

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
});

export { CardContent, CardDescription, CardFooter, CardHeader, CardRoot, CardTitle };
export type { CardVariant } from "./Card";
export { cardVariants } from "@heroui/styles";
export type { CardVariants } from "@heroui/styles";
