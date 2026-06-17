import "./styles/global.css";
import { initialDevices } from "@/data/initialdevices";
import { DeviceTable } from "@/components/devices/DevicesTable";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { DeviceForm } from "./components/devices/DeviceForm";
import type { Device } from "./types/device";
import { useState } from "react";
import { DashboardCards } from "./components/dashboard/DashboardCards";
import { DeviceFilter } from "./components/filters/DeviceFilter";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";

function App() {
  const [devices, setDevices] = useLocalStorage("devices", initialDevices);
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const handleAddDevice = (newDevice: Device) => {
    setDevices((prev) => [...prev, newDevice]);
    setOpen(false);
  };

  const handleDeleteDevice = (id: string) => {
    setDevices((prev) => prev.filter((device) => device.id !== id));
  };

  const handleEditDevice = (device: Device) => {
    setSelectedDevice(device);
    setOpen(true);
  };

  const handleUpdateDevice = (updatedDevice: Device) => {
    setDevices((prev) =>
      prev.map((device) =>
        device.id === updatedDevice.id ? updatedDevice : device,
      ),
    );

    setOpen(false);
    setSelectedDevice(null);
  };

  const totalDevices = devices.length;
  const assignedDevice = devices.filter(
    (device) => device.assignedEmployee.trim() !== "",
  ).length;
  const unassignedDevice = devices.filter(
    (device) => device.status === "Unassigned",
  ).length;
  const devicesInRepair = devices.filter(
    (device) => device.status === "In Repair",
  ).length;

  const filteredDevices = devices.filter((device) => {
    const matchedSearch =
      device.deviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.deviceType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.assignedEmployee.toLowerCase().includes(searchTerm.toLowerCase());

    const matchedStatus =
      statusFilter === "All" || device.status === statusFilter;

    return matchedSearch && matchedStatus;
  });

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-slate-100">
      <main className="container mx-auto py-8 px-4">
        <div className="space-y-6">
          <header className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">
              Device Tracking Dashboard
            </h1>
            <p className="text-muted-foreground">
              Track company devices, assignments, and repair status.
            </p>
          </header>
          <section>
            <DashboardCards
              totalDevices={totalDevices}
              assignedDevices={assignedDevice}
              unassignedDevices={unassignedDevice}
              devicesInRepair={devicesInRepair}
            />
          </section>
          <section>
            <Card className="shadow-sm">
              <CardContent className="pt-2">
                <DeviceFilter
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  statusFilter={statusFilter}
                  setStatusFilter={setStatusFilter}
                  filteredDevices={filteredDevices}
                />
              </CardContent>
            </Card>
          </section>
          <section>
            <Card className="shadow-sm">
              <CardHeader className="flex items-center justify-between mb-4">
                <CardTitle className="text-xl font-semibold">
                  Device List
                </CardTitle>
                <DeviceForm
                  open={open}
                  setOpen={setOpen}
                  onAddDevice={handleAddDevice}
                  selectedDevice={selectedDevice}
                  setSelectedDevice={setSelectedDevice}
                  onUpdateDevice={handleUpdateDevice}
                ></DeviceForm>
              </CardHeader>
              <CardContent>
                <DeviceTable
                  devices={filteredDevices}
                  onDeleteDevice={handleDeleteDevice}
                  onEditDevice={handleEditDevice}
                />
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
