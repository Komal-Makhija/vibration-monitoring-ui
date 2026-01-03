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
import { Plus, Pencil, Trash2 } from "lucide-react"
import { useState } from "react"

const alertRules = [
  {
    id: 1,
    name: "High Vibration Alert",
    parameter: "RMS Velocity",
    threshold: "4.5 mm/s",
    severity: "Critical",
    channels: "Email, SMS",
    enabled: true,
  },
  {
    id: 2,
    name: "Temperature Warning",
    parameter: "Temperature",
    threshold: "85°C",
    severity: "Warning",
    channels: "Email",
    enabled: true,
  },
  {
    id: 3,
    name: "Device Offline",
    parameter: "Connection Status",
    threshold: "5 min",
    severity: "Warning",
    channels: "Email, SMS, Slack",
    enabled: true,
  },
  {
    id: 4,
    name: "Peak Acceleration",
    parameter: "Acceleration",
    threshold: "0.8 g",
    severity: "Critical",
    channels: "Email, SMS",
    enabled: false,
  },
]

export default function AdminAlertsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingRule, setEditingRule] = useState<(typeof alertRules)[0] | null>(null)

  const handleEdit = (rule: (typeof alertRules)[0]) => {
    setEditingRule(rule)
    setIsDialogOpen(true)
  }

  const handleAdd = () => {
    setEditingRule(null)
    setIsDialogOpen(true)
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Alert Rules Configuration</h2>
            <p className="text-muted-foreground">Configure thresholds and notification channels</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAdd}>
                <Plus className="h-4 w-4" />
                Add Rule
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingRule ? "Edit Alert Rule" : "Create Alert Rule"}</DialogTitle>
                <DialogDescription>
                  {editingRule
                    ? "Update alert rule configuration"
                    : "Define a new alert rule and notification settings"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rule Name</label>
                  <Input placeholder="e.g., High Vibration Alert" defaultValue={editingRule?.name} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Parameter</label>
                  <Select defaultValue={editingRule?.parameter.toLowerCase().replace(" ", "-") || "velocity"}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select parameter" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="velocity">RMS Velocity</SelectItem>
                      <SelectItem value="acceleration">Acceleration</SelectItem>
                      <SelectItem value="temperature">Temperature</SelectItem>
                      <SelectItem value="connection">Connection Status</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Threshold Value</label>
                  <Input placeholder="e.g., 4.5 mm/s" defaultValue={editingRule?.threshold} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Severity</label>
                  <Select defaultValue={editingRule?.severity.toLowerCase() || "warning"}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select severity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="warning">Warning</SelectItem>
                      <SelectItem value="info">Info</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Notification Channels</label>
                  <div className="flex flex-wrap gap-2 p-3 border rounded-md bg-muted/30">
                    <Badge variant="secondary">Email</Badge>
                    <Badge variant="secondary">SMS</Badge>
                    <Badge variant="outline">Slack</Badge>
                    <Badge variant="outline">PagerDuty</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">Click to toggle channels</p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsDialogOpen(false)}>{editingRule ? "Save Changes" : "Create Rule"}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rule Name</TableHead>
                <TableHead>Parameter</TableHead>
                <TableHead>Threshold</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Channels</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alertRules.map((rule) => (
                <TableRow key={rule.id}>
                  <TableCell className="font-medium">{rule.name}</TableCell>
                  <TableCell className="text-muted-foreground">{rule.parameter}</TableCell>
                  <TableCell className="font-mono">{rule.threshold}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      style={{
                        borderColor: rule.severity === "Critical" ? "var(--status-critical)" : "var(--status-warning)",
                        color: rule.severity === "Critical" ? "var(--status-critical)" : "var(--status-warning)",
                      }}
                    >
                      {rule.severity}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{rule.channels}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      style={{
                        borderColor: rule.enabled ? "var(--status-success)" : "var(--status-inactive)",
                        color: rule.enabled ? "var(--status-success)" : "var(--status-inactive)",
                      }}
                    >
                      {rule.enabled ? "Enabled" : "Disabled"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon-sm" onClick={() => handleEdit(rule)}>
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon-sm" style={{ color: "var(--status-critical)" }}>
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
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
