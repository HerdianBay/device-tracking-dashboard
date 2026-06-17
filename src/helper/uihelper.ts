import type { Device } from "@/types/device";

const getStatusVariant = (status: Device["status"]) => {
  switch (status) {
    case "Active":
      return "default";

    case "Borrowed":
      return "secondary";

    case "In Repair":
      return "destructive";

    case "Unassigned":
      return "outline";

    default:
      return "default";
  }
};

export { getStatusVariant };
