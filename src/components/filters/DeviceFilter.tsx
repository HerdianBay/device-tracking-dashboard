import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "../ui/button";
import { Download } from "lucide-react";
import { exportDevicesToCSV } from "@/helper/exportDevicesToCSV";
import type { Device } from "@/types/device";

interface DeviceFiltersProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  statusFilter: string;
  setStatusFilter: (value: string) => void;
  filteredDevices: Device[];
}

export function DeviceFilter({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  filteredDevices,
}: DeviceFiltersProps) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Search Devices</h2>
      <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
        <div className="flex flex-col gap-4 md:flex-row md:basis-3/4 shrink-0">
          <Input
            placeholder="Search devices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Status</SelectItem>

              <SelectItem value="Active">Active</SelectItem>

              <SelectItem value="Borrowed">Borrowed</SelectItem>

              <SelectItem value="In Repair">In Repair</SelectItem>

              <SelectItem value="Unassigned">Unassigned</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Button
            variant="outline"
            onClick={() => {
              if (filteredDevices.length === 0) {
                alert("No devices to export");
                return;
              } else {
                exportDevicesToCSV(filteredDevices);
              }
            }}
          >
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        </div>
      </div>
    </div>
  );
}
