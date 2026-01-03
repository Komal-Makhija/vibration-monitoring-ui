"use client"

import { AppLayout } from "@/components/app-layout"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Check } from "lucide-react"
import { useHierarchy } from "@/lib/hierarchy-context"

const allAlerts = [
  {
    id: 1,
    timestamp: "2025-01-15 14:23:45",
    asset: "Motor B-7",
    assetId: "asset-1",
    severity: "Warning",
    message: "RMS Velocity exceeded threshold (3.9 mm/s)",
    status: "Active",
  },
  {
    id: 2,
    timestamp: "2025-01-15 13:12:30",
    asset: "Pump A-3",
    assetId: "asset-2",
    severity: "Critical",
    message: "Temperature spike detected (89°C)",
    status: "Active",
  },
  {
    id: 3,
    timestamp: "2025-01-15 11:45:12",
    asset: "Compressor C-12",
    assetId: "asset-3",
    severity: "Warning",
    message: "Bearing fault detected in frequency analysis",
    status: "Active",
  },
  {
    id: 4,
    timestamp: "2025-01-15 09:34:22",
    asset: "Fan D-5",
    assetId: "asset-4",
    severity: "Info",
    message: "Device reconnected after brief disconnect",
    status: "Acknowledged",
  },
  {
    id: 5,
    timestamp: "2025-01-14 16:55:10",
    asset: "Motor B-7",
    assetId: "asset-1",
    severity: "Warning",
    message: "Elevated vibration levels detected",
    status: "Resolved",
  },
]

export default function OperatorAlertsPage() {
  const { selectedNode } = useHierarchy()

  const alerts = allAlerts.filter((alert) => {
    if (!selectedNode) return true

    if (selectedNode.type === "plant") {
      return true // Show all alerts for plant level
    }

    if (selectedNode.type === "asset") {
      return alert.assetId === selectedNode.id
    }

    if (selectedNode.type === "device") {
      // Find the parent asset of the device
      const parentAsset = selectedNode.parentId
      return alert.assetId === parentAsset
    }

    return true
  })

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Alerts</h2>
          <p className="text-muted-foreground">
            {selectedNode ? `Showing alerts for ${selectedNode.name}` : "Active and historical system alerts"}
          </p>
        </div>

        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Asset</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {alerts.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell className="font-mono text-sm">{alert.timestamp}</TableCell>
                  <TableCell className="font-medium">{alert.asset}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      style={{
                        borderColor:
                          alert.severity === "Critical"
                            ? "var(--status-critical)"
                            : alert.severity === "Warning"
                              ? "var(--status-warning)"
                              : "var(--status-info)",
                        color:
                          alert.severity === "Critical"
                            ? "var(--status-critical)"
                            : alert.severity === "Warning"
                              ? "var(--status-warning)"
                              : "var(--status-info)",
                      }}
                    >
                      {alert.severity}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-md text-muted-foreground">{alert.message}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      style={{
                        borderColor:
                          alert.status === "Active"
                            ? "var(--status-critical)"
                            : alert.status === "Acknowledged"
                              ? "var(--status-warning)"
                              : "var(--status-success)",
                        color:
                          alert.status === "Active"
                            ? "var(--status-critical)"
                            : alert.status === "Acknowledged"
                              ? "var(--status-warning)"
                              : "var(--status-success)",
                      }}
                    >
                      {alert.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {alert.status === "Active" && (
                      <Button variant="ghost" size="sm">
                        <Check className="h-3.5 w-3.5 mr-1" />
                        Acknowledge
                      </Button>
                    )}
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
