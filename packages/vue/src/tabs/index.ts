import {
  TabsIndicator,
  TabsList,
  TabsListContainer,
  TabsPanel,
  TabsRoot,
  TabsSeparator,
  TabsTab,
} from "./Tabs";

export const Tabs = Object.assign(TabsRoot, {
  ListContainer: TabsListContainer,
  List: TabsList,
  Tab: TabsTab,
  Indicator: TabsIndicator,
  Panel: TabsPanel,
  Separator: TabsSeparator,
});

export {
  TabsIndicator,
  TabsList,
  TabsListContainer,
  TabsPanel,
  TabsRoot,
  TabsSeparator,
  TabsTab,
};
export type { TabsAlign, TabsKey, TabsOrientation, TabsSlotState, TabsVariant } from "./Tabs";
export { tabsVariants } from "@heroui/styles";
export type { TabsVariants } from "@heroui/styles";
