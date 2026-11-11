export type Person = {
  id: string;
  name: string;
  role: string;
  status: "Active" | "Paused" | "Vacation";
  email: string;
};

export const people: Person[] = [
  { id: "1", name: "Kate Moore", role: "CEO", status: "Active", email: "kate.moore@acme.com" },
  { id: "2", name: "John Doe", role: "Engineer", status: "Active", email: "john.doe@acme.com" },
  { id: "3", name: "Jane Smith", role: "Designer", status: "Paused", email: "jane.smith@acme.com" },
  { id: "4", name: "Robert Chen", role: "Product Manager", status: "Active", email: "robert.chen@acme.com" },
  { id: "5", name: "Amelia Brooks", role: "Support", status: "Vacation", email: "amelia.brooks@acme.com" },
  { id: "6", name: "Noah Patel", role: "Engineer", status: "Active", email: "noah.patel@acme.com" },
];

export const statusColor: Record<Person["status"], "success" | "warning" | "danger"> = {
  Active: "success",
  Paused: "warning",
  Vacation: "danger",
};
