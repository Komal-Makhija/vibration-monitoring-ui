"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Building2, Cpu, AlertTriangle } from "lucide-react"
import { useRouter } from "next/navigation"

export default function SuperAdminOverviewPage() {
  const router = useRouter()

  const kpis = [
    {
      title: "Total Tenants",
      value: "47",
      icon: Building2,
      change: "+3 this month",
      action: () => router.push("/superadmin/tenants"),
    },
    {
      title: "Active Licenses",
      value: "142",
      icon: Shield,
      change: "95% utilization",
      action: () => router.push("/superadmin/licenses"),
    },
    {
      title: "Online Sensors",
      value: "1,847",
      icon: Cpu,
      change: "98.2% uptime",
      action: () => router.push("/superadmin/devices"),
    },
    {
      title: "Critical Alerts",
      value: "5",
      icon: AlertTriangle,
      change: "Across 3 tenants",
      action: () => router.push("/superadmin/devices"),
    },
  ]

  const activities = [
    { tenant: "Acme Manufacturing", action: "New license activated", time: "2 hours ago" },
    { tenant: "TechCorp Industries", action: "Added 15 devices", time: "5 hours ago" },
    { tenant: "Global Metals Inc", action: "License renewed", time: "1 day ago" },
    { tenant: "Precision Parts Ltd", action: "User created", time: "2 days ago" },
  ]

  const licenseAlerts = [
    { tenant: "Industrial Systems Co", expires: "in 7 days", severity: "warning" },
    { tenant: "Manufacturing Plus", expires: "in 14 days", severity: "info" },
    { tenant: "Automation Works", expires: "in 21 days", severity: "info" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground mb-1">Platform Overview</h1>
        <p className="text-sm text-muted-foreground">Global system monitoring and health</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <Card key={kpi.title} className="cursor-pointer hover:shadow-md transition-shadow" onClick={kpi.action}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{kpi.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{kpi.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Tenant Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activities.map((activity, i) => (
                <div
                  key={i}
                  className="flex items-start justify-between py-2 px-2 border-b border-border last:border-0 cursor-pointer hover:bg-muted/50 rounded transition-colors"
                  onClick={() => router.push("/superadmin/tenants")}
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{activity.tenant}</p>
                    <p className="text-xs text-muted-foreground">{activity.action}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>License Expiry Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {licenseAlerts.map((alert, i) => (
                <div
                  key={i}
                  className="flex items-start justify-between py-2 px-2 border-b border-border last:border-0 cursor-pointer hover:bg-muted/50 rounded transition-colors"
                  onClick={() => router.push("/superadmin/licenses")}
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{alert.tenant}</p>
                    <p className="text-xs text-muted-foreground">License expires {alert.expires}</p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      alert.severity === "warning"
                        ? "bg-status-warning/10 text-status-warning"
                        : "bg-status-info/10 text-status-info"
                    }`}
                  >
                    {alert.severity}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
