"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Key, Plus, Copy, Search } from "lucide-react"

const licenses = [
  {
    key: "LIC-ACME-PRO-2024-A1B2C3",
    tenant: "Acme Manufacturing",
    type: "Professional",
    devices: "10",
    issued: "2024-01-15",
    expires: "2025-01-15",
    status: "Active",
  },
  {
    key: "LIC-TECH-ENT-2024-D4E5F6",
    tenant: "TechCorp Industries",
    type: "Enterprise",
    devices: "25",
    issued: "2024-02-20",
    expires: "2025-02-20",
    status: "Active",
  },
  {
    key: "LIC-GLOB-ENT-2023-G7H8I9",
    tenant: "Global Metals Inc",
    type: "Enterprise",
    devices: "50",
    issued: "2023-11-10",
    expires: "2024-11-10",
    status: "Active",
  },
  {
    key: "LIC-PREC-TRL-2024-J1K2L3",
    tenant: "Precision Parts Ltd",
    type: "Trial",
    devices: "5",
    issued: "2024-12-01",
    expires: "2025-01-01",
    status: "Trial",
  },
]

export default function SuperAdminLicensesPage() {
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">License Management</h1>
          <p className="text-sm text-muted-foreground">Generate and manage platform license keys</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Generate License
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Generate New License</DialogTitle>
              <DialogDescription>Create a new license key for a tenant</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="tenant-select">Tenant</Label>
                <Select>
                  <SelectTrigger id="tenant-select">
                    <SelectValue placeholder="Select tenant" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="acme">Acme Manufacturing</SelectItem>
                    <SelectItem value="techcorp">TechCorp Industries</SelectItem>
                    <SelectItem value="global">Global Metals Inc</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="license-type">License Type</Label>
                <Select>
                  <SelectTrigger id="license-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="trial">Trial (30 days)</SelectItem>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="enterprise">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="device-limit">Device Limit</Label>
                <Input id="device-limit" type="number" placeholder="10" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="expiry-date">Expiry Date</Label>
                <Input id="expiry-date" type="date" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)}>Generate License</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5" />
              All Licenses
            </CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search licenses..." className="pl-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>License Key</TableHead>
                <TableHead>Tenant</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="text-right">Devices</TableHead>
                <TableHead>Issued</TableHead>
                <TableHead>Expires</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {licenses.map((license) => (
                <TableRow key={license.key}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs">{license.key}</span>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{license.tenant}</TableCell>
                  <TableCell>{license.type}</TableCell>
                  <TableCell className="text-right">{license.devices}</TableCell>
                  <TableCell className="text-muted-foreground">{license.issued}</TableCell>
                  <TableCell className="text-muted-foreground">{license.expires}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                        license.status === "Active"
                          ? "bg-status-success/10 text-status-success"
                          : "bg-status-info/10 text-status-info"
                      }`}
                    >
                      {license.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      Revoke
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
