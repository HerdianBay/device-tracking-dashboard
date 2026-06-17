export type DeviceStatus = "Active" | "Borrowed" | "In Repair" | "Unassigned";

export interface Device {
  id: string;
  deviceName: string;
  deviceType: string;
  assignedEmployee: string;
  status: DeviceStatus;
  lastCheckedDate: string;
  notes: string;
}
