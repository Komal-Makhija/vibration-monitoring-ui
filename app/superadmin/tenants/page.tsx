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
import { Building2, Plus, Search, Activity, Clock, AlertCircle, Eye, Users, Key, BarChart3, Trash2 } from "lucide-react"

const tenants = [
  {
    id: "TNT-001",
    name: "Acme Manufacturing",
    contact: "john@acme.com",
    licenses: 12,
    devices: 45,
    users: 8,
    status: "Active",
    created: "2024-01-15",
    lastActive: "2025-01-02 14:30",
    plan: "Professional",
    health: "Healthy",
  },
  {
    id: "TNT-002",
    name: "TechCorp Industries",
    contact: "admin@techcorp.com",
    licenses: 8,
    devices: 32,
    users: 5,
    status: "Active",
    created: "2024-02-20",
    lastActive: "2025-01-01 09:15",
    plan: "Professional",
    health: "Healthy",
  },
  {
    id: "TNT-003",
    name: "Global Metals Inc",
    contact: "ops@globalmetals.com",
    licenses: 20,
    devices: 78,
    users: 15,
    status: "Active",
    created: "2023-11-10",
    lastActive: "2025-01-02 16:45",
    plan: "Enterprise",
    health: "Warning",
  },
  {
    id: "TNT-004",
    name: "Precision Parts Ltd",
    contact: "support@precisionparts.com",
    licenses: 5,
    devices: 18,
    users: 3,
    status: "Trial",
    created: "2024-12-01",
    lastActive: "2024-12-28 11:20",
    plan: "Starter",
    health: "Healthy",
  },
]

const activityLog = {
  "TNT-001": [
    { time: "2025-01-02 14:30", action: "User login", user: "john@acme.com" },
    { time: "2025-01-02 13:45", action: "Device added", user: "operator1" },
    { time: "2025-01-02 10:20", action: "License renewed", user: "admin@acme.com" },
    { time: "2025-01-01 16:00", action: "Report generated", user: "operator2" },
  ],
  "TNT-002": [
    { time: "2025-01-01 09:15", action: "Alert acknowledged", user: "admin@techcorp.com" },
    { time: "2024-12-31 15:30", action: "User created", user: "admin@techcorp.com" },
  ],
  "TNT-003": [
    { time: "2025-01-02 16:45", action: "High device activity", user: "system" },
    { time: "2025-01-02 14:20", action: "License limit warning", user: "system" },
  ],
  "TNT-004": [{ time: "2024-12-28 11:20", action: "Trial subscription started", user: "system" }],
}

export default function SuperAdminTenantsPage() {
  const [addDialogOpen, setAddDialogOpen] = useState(false)
  const [selectedTenant, setSelectedTenant] = useState<(typeof tenants)[0] | null>(null)
  const [manageDialogOpen, setManageDialogOpen] = useState(false)
  const [activityDialogOpen, setActivityDialogOpen] = useState(false)
  const [resetPasswordDialogOpen, setResetPasswordDialogOpen] = useState(false)
  const [manageAdminsDialogOpen, setManageAdminsDialogOpen] = useState(false)
  const [manageLicensesDialogOpen, setManageLicensesDialogOpen] = useState(false)
  const [viewDashboardDialogOpen, setViewDashboardDialogOpen] = useState(false)
  const [metricsDialogOpen, setMetricsDialogOpen] = useState(false)
  const [deleteTenantDialogOpen, setDeleteTenantDialogOpen] = useState(false)
  const [editTenantDialogOpen, setEditTenantDialogOpen] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isSuspended, setIsSuspended] = useState<Record<string, boolean>>({})

  const handleManageTenant = (tenant: (typeof tenants)[0]) => {
    setSelectedTenant(tenant)
    setManageDialogOpen(true)
  }

  const handleViewActivity = (tenant: (typeof tenants)[0]) => {
    setSelectedTenant(tenant)
    setActivityDialogOpen(true)
  }

  const toggleSuspend = (tenantId: string) => {
    setIsSuspended((prev) => ({
      ...prev,
      [tenantId]: !prev[tenantId],
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Tenant Management</h1>
          <p className="text-sm text-muted-foreground">Manage customer organizations and subscriptions</p>
        </div>
        <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Add Tenant
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Tenant</DialogTitle>
              <DialogDescription>Add a new organization to the platform</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="org-name">Organization Name</Label>
                <Input id="org-name" placeholder="Enter organization name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email">Contact Email</Label>
                <Input id="contact-email" type="email" placeholder="admin@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="license-count">Initial Licenses</Label>
                <Input id="license-count" type="number" placeholder="5" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="plan">Subscription Plan</Label>
                <select id="plan" className="w-full px-3 py-2 border border-border rounded-md">
                  <option>Starter</option>
                  <option>Professional</option>
                  <option>Enterprise</option>
                </select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setAddDialogOpen(false)}>Create Tenant</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              All Tenants
            </CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search tenants..." className="pl-9" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tenant ID</TableHead>
                <TableHead>Organization</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead className="text-right">Devices</TableHead>
                <TableHead className="text-right">Users</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Active</TableHead>
                <TableHead>Health</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tenants.map((tenant) => (
                <TableRow key={tenant.id}>
                  <TableCell className="font-mono text-xs">{tenant.id}</TableCell>
                  <TableCell className="font-medium">{tenant.name}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{tenant.contact}</TableCell>
                  <TableCell className="text-sm">{tenant.plan}</TableCell>
                  <TableCell className="text-right">{tenant.devices}</TableCell>
                  <TableCell className="text-right">{tenant.users}</TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                        isSuspended[tenant.id]
                          ? "bg-status-error/10 text-status-error"
                          : tenant.status === "Active"
                            ? "bg-status-success/10 text-status-success"
                            : "bg-status-info/10 text-status-info"
                      }`}
                    >
                      {isSuspended[tenant.id] ? "Suspended" : tenant.status}
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">{tenant.lastActive}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {tenant.health === "Warning" ? (
                        <>
                          <AlertCircle className="h-4 w-4 text-status-warning" />
                          <span className="text-xs text-status-warning">Warning</span>
                        </>
                      ) : (
                        <>
                          <div className="h-2 w-2 rounded-full bg-status-success"></div>
                          <span className="text-xs text-status-success">Healthy</span>
                        </>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button size="sm" variant="outline" onClick={() => handleManageTenant(tenant)}>
                      Manage
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleViewActivity(tenant)} className="gap-1">
                      <Activity className="h-3 w-3" />
                      Activity
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={manageDialogOpen} onOpenChange={setManageDialogOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Manage Tenant</DialogTitle>
            <DialogDescription>{selectedTenant?.name}</DialogDescription>
          </DialogHeader>
          {selectedTenant && (
            <div className="space-y-6 py-4">
              <div className="space-y-4">
                <h3 className="font-semibold text-sm">Tenant Details</h3>
                <div className="grid gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tenant ID:</span>
                    <span className="font-mono">{selectedTenant.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Plan:</span>
                    <span className="font-medium">{selectedTenant.plan}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Created:</span>
                    <span>{selectedTenant.created}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Licenses:</span>
                    <span className="font-medium">{selectedTenant.licenses}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Users:</span>
                    <span className="font-medium">{selectedTenant.users}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-sm">Actions</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Dialog open={editTenantDialogOpen} onOpenChange={setEditTenantDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="sm">
                        Edit Tenant Details
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-sm">
                      <DialogHeader>
                        <DialogTitle>Edit Tenant Details</DialogTitle>
                        <DialogDescription>{selectedTenant?.name}</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="tenant-name">Organization Name</Label>
                          <Input id="tenant-name" defaultValue={selectedTenant?.name} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="contact-email">Contact Email</Label>
                          <Input id="contact-email" type="email" defaultValue={selectedTenant?.contact} />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="tenant-plan">Current Plan</Label>
                          <select
                            id="tenant-plan"
                            className="w-full px-3 py-2 border border-border rounded-md text-sm"
                            defaultValue={selectedTenant?.plan}
                          >
                            <option>Starter</option>
                            <option>Professional</option>
                            <option>Enterprise</option>
                          </select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setEditTenantDialogOpen(false)}>
                          Cancel
                        </Button>
                        <Button onClick={() => setEditTenantDialogOpen(false)}>Save Changes</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="sm">
                    Change Subscription Plan
                  </Button>
                  <Dialog open={resetPasswordDialogOpen} onOpenChange={setResetPasswordDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="sm">
                        <Key className="h-4 w-4" />
                        Reset Admin Password
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-sm">
                      <DialogHeader>
                        <DialogTitle>Reset Admin Password</DialogTitle>
                        <DialogDescription>Generate a temporary password for the tenant admin</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="bg-muted p-3 rounded text-sm">
                          <p className="font-mono text-center py-2 font-bold">TMP-8K9x2Qm5vP</p>
                          <p className="text-xs text-muted-foreground text-center">Temporary password generated</p>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Send this temporary password to the admin. They will be prompted to change it on next login.
                        </p>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setResetPasswordDialogOpen(false)}>
                          Close
                        </Button>
                        <Button onClick={() => setResetPasswordDialogOpen(false)}>Copy & Close</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Dialog open={manageAdminsDialogOpen} onOpenChange={setManageAdminsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="sm">
                        <Users className="h-4 w-4" />
                        Manage Admins
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-sm">
                      <DialogHeader>
                        <DialogTitle>Manage Tenant Admins</DialogTitle>
                        <DialogDescription>Add or remove admin users</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-3">
                          {[
                            { email: "john@acme.com", role: "Primary Admin", status: "Active" },
                            { email: "ops@acme.com", role: "Admin", status: "Active" },
                          ].map((admin, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 border rounded">
                              <div className="text-sm">
                                <p className="font-medium">{admin.email}</p>
                                <p className="text-xs text-muted-foreground">{admin.role}</p>
                              </div>
                              <Button size="sm" variant="ghost" className="text-destructive">
                                Remove
                              </Button>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-2 pt-4 border-t">
                          <Label htmlFor="new-admin-email">Add New Admin</Label>
                          <div className="flex gap-2">
                            <Input id="new-admin-email" placeholder="admin@acme.com" className="text-sm" />
                            <Button size="sm">Add</Button>
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setManageAdminsDialogOpen(false)}>
                          Close
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Dialog open={manageLicensesDialogOpen} onOpenChange={setManageLicensesDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="sm">
                        <Key className="h-4 w-4" />
                        Manage Licenses
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-sm">
                      <DialogHeader>
                        <DialogTitle>Manage Licenses</DialogTitle>
                        <DialogDescription>{selectedTenant?.name}</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-3">
                          <div className="text-sm">
                            <p className="text-muted-foreground mb-2">Current Licenses: {selectedTenant?.licenses}</p>
                            <div className="flex gap-2">
                              <Input
                                type="number"
                                placeholder="5"
                                className="text-sm"
                                defaultValue={selectedTenant?.licenses}
                              />
                              <Button size="sm">Update</Button>
                            </div>
                          </div>
                          <div className="border-t pt-4 space-y-2">
                            <h4 className="font-medium text-sm">License Keys</h4>
                            {[
                              { key: "LIC-001-ABC123", created: "2024-01-15", active: true },
                              { key: "LIC-002-DEF456", created: "2024-06-20", active: true },
                            ].map((lic, idx) => (
                              <div key={idx} className="text-xs p-2 bg-muted rounded">
                                <p className="font-mono">{lic.key}</p>
                                <p className="text-muted-foreground">Created: {lic.created}</p>
                              </div>
                            ))}
                          </div>
                          <Button variant="outline" className="w-full bg-transparent" size="sm">
                            Generate New Key
                          </Button>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setManageLicensesDialogOpen(false)}>
                          Close
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Dialog open={metricsDialogOpen} onOpenChange={setMetricsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="sm">
                        <BarChart3 className="h-4 w-4" />
                        View Metrics
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-sm">
                      <DialogHeader>
                        <DialogTitle>Usage Metrics</DialogTitle>
                        <DialogDescription>{selectedTenant.name}</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-3">
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Device Usage</span>
                              <span className="font-medium">
                                {selectedTenant.devices} / {selectedTenant.licenses}
                              </span>
                            </div>
                            <div className="h-2 bg-muted rounded overflow-hidden">
                              <div
                                className="h-full bg-blue-500"
                                style={{ width: `${(selectedTenant.devices / selectedTenant.licenses) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">User Limit</span>
                              <span className="font-medium">{selectedTenant.users} / 20</span>
                            </div>
                            <div className="h-2 bg-muted rounded overflow-hidden">
                              <div
                                className="h-full bg-green-500"
                                style={{ width: `${(selectedTenant.users / 20) * 100}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Storage Usage</span>
                              <span className="font-medium">45 GB / 100 GB</span>
                            </div>
                            <div className="h-2 bg-muted rounded overflow-hidden">
                              <div className="h-full bg-orange-500" style={{ width: "45%" }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setMetricsDialogOpen(false)}>
                          Close
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Dialog open={viewDashboardDialogOpen} onOpenChange={setViewDashboardDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" size="sm">
                        <Eye className="h-4 w-4" />
                        View Tenant Dashboard
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-sm">
                      <DialogHeader>
                        <DialogTitle>View Tenant Dashboard</DialogTitle>
                        <DialogDescription>{selectedTenant?.name}</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <p className="text-sm text-muted-foreground">
                          You can view this tenant's dashboard in view-only mode to troubleshoot issues.
                        </p>
                        <div className="bg-muted p-3 rounded text-sm">
                          <p className="font-mono text-center py-2">tenant-dashboard-{selectedTenant?.id}</p>
                          <p className="text-xs text-muted-foreground text-center">View-only access URL</p>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setViewDashboardDialogOpen(false)}>
                          Close
                        </Button>
                        <Button
                          onClick={() => {
                            window.open(`/admin/dashboard?view=${selectedTenant?.id}`, "_blank")
                            setViewDashboardDialogOpen(false)
                          }}
                        >
                          Open Dashboard
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <Dialog open={deleteTenantDialogOpen} onOpenChange={setDeleteTenantDialogOpen}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start gap-2 text-destructive hover:text-destructive bg-transparent"
                        size="sm"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete Tenant
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-sm">
                      <DialogHeader>
                        <DialogTitle>Delete Tenant</DialogTitle>
                        <DialogDescription>This action cannot be undone</DialogDescription>
                      </DialogHeader>
                      {!showDeleteConfirm ? (
                        <div className="space-y-4 py-4">
                          <p className="text-sm">
                            Are you sure you want to permanently delete <strong>{selectedTenant.name}</strong>?
                          </p>
                          <p className="text-xs text-muted-foreground">
                            All data including devices, users, and configurations will be permanently removed.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-4 py-4">
                          <p className="text-sm font-medium">Type the tenant name to confirm:</p>
                          <Input defaultValue="" placeholder={selectedTenant.name} />
                        </div>
                      )}
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteTenantDialogOpen(false)}>
                          Cancel
                        </Button>
                        {!showDeleteConfirm ? (
                          <Button variant="destructive" onClick={() => setShowDeleteConfirm(true)}>
                            Continue
                          </Button>
                        ) : (
                          <Button
                            variant="destructive"
                            onClick={() => {
                              setDeleteTenantDialogOpen(false)
                              setShowDeleteConfirm(false)
                            }}
                          >
                            Delete Permanently
                          </Button>
                        )}
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <Button
                className="w-full"
                variant={isSuspended[selectedTenant.id] ? "default" : "destructive"}
                onClick={() => toggleSuspend(selectedTenant.id)}
              >
                {isSuspended[selectedTenant.id] ? "Reactivate Tenant" : "Suspend Tenant"}
              </Button>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setManageDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={activityDialogOpen} onOpenChange={setActivityDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Activity Log</DialogTitle>
            <DialogDescription>{selectedTenant?.name}</DialogDescription>
          </DialogHeader>
          {selectedTenant && (
            <div className="space-y-4 py-4 max-h-96 overflow-y-auto">
              {activityLog[selectedTenant.id as keyof typeof activityLog]?.map((activity, idx) => (
                <div key={idx} className="flex gap-4 pb-4 border-b last:border-0">
                  <div className="flex-shrink-0 mt-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm">{activity.action}</p>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">By: {activity.user}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setActivityDialogOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editTenantDialogOpen} onOpenChange={setEditTenantDialogOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Edit Tenant Details</DialogTitle>
            <DialogDescription>{selectedTenant?.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-org-name">Organization Name</Label>
              <Input id="edit-org-name" defaultValue={selectedTenant?.name} placeholder="Enter organization name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-contact-email">Contact Email</Label>
              <Input
                id="edit-contact-email"
                type="email"
                defaultValue={selectedTenant?.contact}
                placeholder="admin@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-license-count">Licenses</Label>
              <Input id="edit-license-count" type="number" defaultValue={selectedTenant?.licenses} placeholder="5" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-plan">Subscription Plan</Label>
              <select
                id="edit-plan"
                className="w-full px-3 py-2 border border-border rounded-md"
                defaultValue={selectedTenant?.plan}
              >
                <option>Starter</option>
                <option>Professional</option>
                <option>Enterprise</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditTenantDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setEditTenantDialogOpen(false)}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
