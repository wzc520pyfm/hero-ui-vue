import { sidebarIcons } from "./sidebar-icons";

export type SidebarStatus = "new" | "updated" | "preview";

const STATUS: Record<string, SidebarStatus> = {
  "agents-md": "preview",
  "design-md": "preview",
  checkbox: "updated",
  "checkbox-group": "updated",
  "radio-group": "updated",
  calendar: "updated",
  tabs: "new",
  sheet: "new",
  toast: "updated",
  tooltip: "updated",
  slider: "updated",
  switch: "updated",
  "avatar-group": "new",
  "combo-box": "new",
  table: "updated",
};

function slugFromLink(link: string): string {
  const bare = link.replace(/^\/zh(?=\/)/, "").replace(/^\/vue\/?/, "").replace(/\/$/, "");
  const parts = bare.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? "";
}

export function sidebarIcon(link?: string): readonly string[] | undefined {
  if (!link) return undefined;
  const slug = slugFromLink(link);
  if (slug === "vue" || link.endsWith("/vue/") || link.endsWith("/vue")) return sidebarIcons.introduction;
  return sidebarIcons[slug];
}

export function sidebarStatus(link?: string): SidebarStatus | undefined {
  if (!link) return undefined;
  return STATUS[slugFromLink(link)];
}
