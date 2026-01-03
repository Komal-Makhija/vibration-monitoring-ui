"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Plus } from "lucide-react"
import { useState } from "react"

const devices = [
  { id: 1, deviceId: "VIB-001", mac: "A4:CF:12:34:56:01", firmware: "v2.3.1", status: "Online" },
  { id: 2, deviceId: "VIB-002", mac: "A4:CF:12:34:56:02", firmware: "v2.3.1", status: "Online" },
  { id: 3, deviceId: "VIB-003", mac: "A4:CF:12:34:56:03", firmware: "v2.3.0", status: "Online" },
  { id: 4, deviceId: "VIB-004", mac: "A4:CF:12:34:56:04", firmware: "v2.3.1", status: "Offline" },
  { id: 5, deviceId: "VIB-005", mac: "A4:CF:12:34:56:05", firmware: "v2.3.1", status: "Online" },
]

export default function AdminDevicesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Device Management</h2>
            <p className="text-muted-foreground">Monitor and configure vibration sensors</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4" />
                Commission New Device
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Commission New Device</DialogTitle>
                <DialogDescription>Register a new vibration monitoring device to the system</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Device ID</label>
                  <Input placeholder="VIB-XXX" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">MAC Address</label>
                  <Input placeholder="A4:CF:12:34:56:XX" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Location</label>
                  <Input placeholder="e.g., Pump Station A - Motor 3" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Firmware Version</label>
                  <Input placeholder="v2.3.1" defaultValue="v2.3.1" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsDialogOpen(false)}>Commission Device</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device ID</TableHead>
                <TableHead>MAC Address</TableHead>
                <TableHead>Firmware</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Last Seen</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {devices.map((device) => (
                <TableRow key={device.id}>
                  <TableCell className="font-medium font-mono">{device.deviceId}</TableCell>
                  <TableCell className="font-mono text-muted-foreground">{device.mac}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{device.firmware}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor:
                            device.status === "Online" ? "var(--status-success)" : "var(--status-inactive)",
                        }}
                      />
                      <span className="text-sm">{device.status}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {device.status === "Online" ? "Just now" : "2 hours ago"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppLayout>
  )
}
