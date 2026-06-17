import { StatCard } from "./StatCard";

interface DashboardCardsProps {
  totalDevices: number;
  assignedDevices: number;
  unassignedDevices: number;
  devicesInRepair: number;
}

export function DashboardCards({
  totalDevices,
  assignedDevices,
  unassignedDevices,
  devicesInRepair,
}: DashboardCardsProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Devices"
        value={totalDevices}
        styling="border-l-5 border-l-blue-500 shadow-sm"
      ></StatCard>
      <StatCard
        styling="border-l-5 border-l-green-500 shadow-sm"
        title="Assigned Device"
        value={assignedDevices}
      ></StatCard>
      <StatCard
        styling="border-l-5 border-l-yellow-500 shadow-sm"
        title="Unassigned Devices"
        value={unassignedDevices}
      ></StatCard>
      <StatCard
        styling="border-l-5 border-l-red-500 shadow-sm"
        title="Devices In Repair"
        value={devicesInRepair}
      ></StatCard>
    </div>
  );
}
