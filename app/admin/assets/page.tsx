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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Settings, Pencil } from "lucide-react"
import { useState } from "react"

const assets = [
  {
    id: 1,
    name: "Pump A-3",
    type: "Centrifugal Pump",
    device: "VIB-001",
    thresholdVelocity: "4.5 mm/s",
    thresholdTemp: "85°C",
  },
  {
    id: 2,
    name: "Motor B-7",
    type: "Induction Motor",
    device: "VIB-002",
    thresholdVelocity: "3.8 mm/s",
    thresholdTemp: "90°C",
  },
  {
    id: 3,
    name: "Compressor C-12",
    type: "Rotary Compressor",
    device: "VIB-003",
    thresholdVelocity: "5.2 mm/s",
    thresholdTemp: "80°C",
  },
  { id: 4, name: "Fan D-5", type: "Cooling Fan", device: "Not Assigned", thresholdVelocity: "-", thresholdTemp: "-" },
]

export default function AdminAssetsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingAsset, setEditingAsset] = useState<(typeof assets)[0] | null>(null)

  const handleEdit = (asset: (typeof assets)[0]) => {
    setEditingAsset(asset)
    setIsDialogOpen(true)
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Asset Configuration</h2>
            <p className="text-muted-foreground">Configure assets and link monitoring devices</p>
          </div>
          <Button>
            <Settings className="h-4 w-4" />
            Configure Asset
          </Button>
        </div>

        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Linked Device</TableHead>
                <TableHead>Velocity Threshold</TableHead>
                <TableHead>Temp Threshold</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assets.map((asset) => (
                <TableRow key={asset.id}>
                  <TableCell className="font-medium">{asset.name}</TableCell>
                  <TableCell className="text-muted-foreground">{asset.type}</TableCell>
                  <TableCell>
                    {asset.device === "Not Assigned" ? (
                      <Badge variant="outline" style={{ color: "var(--status-warning)" }}>
                        Not Assigned
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="font-mono">
                        {asset.device}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="font-mono">{asset.thresholdVelocity}</TableCell>
                  <TableCell className="font-mono">{asset.thresholdTemp}</TableCell>
                  <TableCell className="text-right">
                    <Dialog open={isDialogOpen && editingAsset?.id === asset.id} onOpenChange={setIsDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="icon-sm" onClick={() => handleEdit(asset)}>
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Configure Asset</DialogTitle>
                          <DialogDescription>Update asset settings and thresholds</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Asset Name</label>
                            <Input defaultValue={editingAsset?.name} />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Linked Device</label>
                            <Select defaultValue={editingAsset?.device}>
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select device" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="VIB-001">VIB-001</SelectItem>
                                <SelectItem value="VIB-002">VIB-002</SelectItem>
                                <SelectItem value="VIB-003">VIB-003</SelectItem>
                                <SelectItem value="VIB-004">VIB-004</SelectItem>
                                <SelectItem value="VIB-005">VIB-005</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Velocity Threshold (mm/s)</label>
                            <Input type="number" defaultValue="4.5" step="0.1" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-medium">Temperature Threshold (°C)</label>
                            <Input type="number" defaultValue="85" />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button onClick={() => setIsDialogOpen(false)}>Save Configuration</Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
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
