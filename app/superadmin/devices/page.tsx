"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Cpu, Search, Download } from "lucide-react"

const devices = [
  {
    id: "DEV-001-A1",
    serialNumber: "VM-2024-001234",
    tenant: "Acme Manufacturing",
    location: "Plant 1 - Line A",
    firmware: "v2.4.1",
    status: "Online",
    lastSeen: "2 min ago",
    commissioned: "2024-01-20",
  },
  {
    id: "DEV-002-B2",
    serialNumber: "VM-2024-001235",
    tenant: "TechCorp Industries",
    location: "Facility 2 - Zone B",
    firmware: "v2.4.1",
    status: "Online",
    lastSeen: "5 min ago",
    commissioned: "2024-02-15",
  },
  {
    id: "DEV-003-C3",
    serialNumber: "VM-2024-001236",
    tenant: "Global Metals Inc",
    location: "Mill 3 - Sector C",
    firmware: "v2.3.8",
    status: "Online",
    lastSeen: "1 min ago",
    commissioned: "2023-12-10",
  },
  {
    id: "DEV-004-D4",
    serialNumber: "VM-2024-001237",
    tenant: "Precision Parts Ltd",
    location: "Workshop 1 - Bay D",
    firmware: "v2.4.1",
    status: "Offline",
    lastSeen: "2 hours ago",
    commissioned: "2024-12-05",
  },
  {
    id: "DEV-005-E5",
    serialNumber: "VM-2024-001238",
    tenant: "Acme Manufacturing",
    location: "Plant 2 - Line B",
    firmware: "v2.4.0",
    status: "Online",
    lastSeen: "3 min ago",
    commissioned: "2024-01-25",
  },
]

export default function SuperAdminDevicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Global Device Registry</h1>
          <p className="text-sm text-muted-foreground">Monitor all devices across all tenants</p>
        </div>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Download className="h-4 w-4" />
          Export Registry
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              <Cpu className="h-5 w-5" />
              All Devices
            </CardTitle>
            <div className="flex items-center gap-4">
              <Select defaultValue="all">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Tenants</SelectItem>
                  <SelectItem value="acme">Acme Manufacturing</SelectItem>
                  <SelectItem value="techcorp">TechCorp Industries</SelectItem>
                  <SelectItem value="global">Global Metals Inc</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all-status">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-status">All Status</SelectItem>
                  <SelectItem value="online">Online</SelectItem>
                  <SelectItem value="offline">Offline</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search devices..." className="pl-9" />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device ID</TableHead>
                <TableHead>Serial Number</TableHead>
                <TableHead>Tenant</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Firmware</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Seen</TableHead>
                <TableHead>Commissioned</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {devices.map((device) => (
                <TableRow key={device.id}>
                  <TableCell className="font-mono text-xs">{device.id}</TableCell>
                  <TableCell className="font-medium">{device.serialNumber}</TableCell>
                  <TableCell>{device.tenant}</TableCell>
                  <TableCell className="text-muted-foreground">{device.location}</TableCell>
                  <TableCell className="font-mono text-xs">{device.firmware}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div
                        className={`h-2 w-2 rounded-full ${
                          device.status === "Online" ? "bg-status-success" : "bg-status-error"
                        }`}
                      />
                      <span className="text-sm">{device.status}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{device.lastSeen}</TableCell>
                  <TableCell className="text-muted-foreground">{device.commissioned}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
