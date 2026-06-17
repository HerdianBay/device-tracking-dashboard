import type { Device } from "@/types/device";

export function exportDevicesToCSV(devices: Device[]) {
  const headers = [
    "Device Name",
    "Device Type",
    "Assigned Employee",
    "Status",
    "Last Checked Date",
    "Notes",
  ];

  const rows = devices.map((device) => [
    device.deviceName,
    device.deviceType,
    device.assignedEmployee,
    device.status,
    device.lastCheckedDate,
    device.notes,
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(","))
    .join("\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = window.URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = `devices-${new Date().toISOString().split("T")[0]}.csv`;

  link.click();

  window.URL.revokeObjectURL(url);
}
