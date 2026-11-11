import {
  AlertContent,
  AlertDescription,
  AlertIndicator,
  AlertRoot,
  AlertTitle,
} from "./Alert";

export const Alert = Object.assign(AlertRoot, {
  Indicator: AlertIndicator,
  Content: AlertContent,
  Title: AlertTitle,
  Description: AlertDescription,
});

export { AlertContent, AlertDescription, AlertIndicator, AlertRoot, AlertTitle };
export type { AlertStatus } from "./context";
