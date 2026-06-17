import type { Device, DeviceStatus } from "@/types/device";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";

interface DeviceFormProps {
  onAddDevice: (device: Device) => void;
  selectedDevice: Device | null;
  setSelectedDevice: (device: Device | null) => void;
  onUpdateDevice: (device: Device) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
}

const emptyForm: Omit<Device, "id"> = {
  deviceName: "",
  deviceType: "",
  assignedEmployee: "",
  status: "Unassigned",
  lastCheckedDate: "",
  notes: "",
};

export function DeviceForm({
  open,
  setOpen,
  onAddDevice,
  selectedDevice,
  setSelectedDevice,
  onUpdateDevice,
}: DeviceFormProps) {
  const [formData, setFormData] = useState(emptyForm);
  const needsEmployee =
    formData.status === "Active" || formData.status === "Borrowed";

  const handleSubmit = () => {
    const requireEmployee =
      formData.status === "Active" || formData.status === "Borrowed";

    if (!formData.deviceName.trim()) return;

    if (!formData.deviceType.trim()) return;

    if (requireEmployee && !formData.assignedEmployee.trim()) {
      alert("Assigned Employee is required");
      return;
    }

    if (selectedDevice) {
      onUpdateDevice({
        id: selectedDevice.id,
        ...formData,
      });
    } else {
      onAddDevice({
        id: crypto.randomUUID(),
        ...formData,
      });
    }

    setOpen(false);
  };

  const handleStatusChange = (status: DeviceStatus) => {
    const requireEmployee = status === "Active" || status === "Borrowed";

    setFormData({
      ...formData,
      status,
      assignedEmployee: requireEmployee ? formData.assignedEmployee : "",
    });
  };

  useEffect(() => {
    if (!open) return;

    if (selectedDevice) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        deviceName: selectedDevice.deviceName,
        deviceType: selectedDevice.deviceType,
        assignedEmployee: selectedDevice.assignedEmployee,
        status: selectedDevice.status,
        lastCheckedDate: selectedDevice.lastCheckedDate,
        notes: selectedDevice.notes,
      });
    } else {
      setFormData(emptyForm);
    }
  }, [open, selectedDevice]);

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        if (!value) setSelectedDevice(null);
        setFormData(emptyForm);
      }}
    >
      <DialogTrigger asChild>
        <Button>
          <Plus className="w-4 h-4" />
          Add Device
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {selectedDevice ? "Edit Device" : "Add Device"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Device Name</Label>

            <Input
              value={formData.deviceName}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  deviceName: e.target.value,
                }))
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Device Type</Label>

            <Input
              value={formData.deviceType}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  deviceType: e.target.value,
                }))
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Assigned Employee</Label>

            <Input
              value={formData.assignedEmployee}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  assignedEmployee: e.target.value,
                }))
              }
              disabled={!needsEmployee}
            />
          </div>

          <div className="space-y-2">
            <Label>Status</Label>

            <Select value={formData.status} onValueChange={handleStatusChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Borrowed">Borrowed</SelectItem>
                <SelectItem value="In Repair">In Repair</SelectItem>
                <SelectItem value="Unassigned">Unassigned</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Last Checked Date</Label>

            <Input
              type="date"
              value={formData.lastCheckedDate}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  lastCheckedDate: e.target.value,
                }))
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Notes</Label>

            <Input
              value={formData.notes}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  notes: e.target.value,
                }))
              }
            />
          </div>
        </div>

        <div className="flex justify-end mt-4">
          <Button onClick={handleSubmit}>
            {selectedDevice ? "Update Device" : "Save Device"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
