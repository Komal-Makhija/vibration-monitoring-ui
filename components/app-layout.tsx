"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  Cpu,
  Factory,
  Bell,
  Activity,
  Wifi,
  User,
  FileText,
  History,
  Settings,
  Building2,
  Key,
  Shield,
  LogOut,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { HierarchyTree } from "@/components/hierarchy-tree"

const operatorNavigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Alerts", href: "/operator/alerts", icon: Bell },
  { name: "Machines", href: "/operator/machines", icon: Factory },
  { name: "History", href: "/operator/history", icon: History },
  { name: "Reports", href: "/operator/reports", icon: FileText },
]

const adminNavigation = [
  { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Users", href: "/admin/users", icon: Users },
  { name: "Devices", href: "/admin/devices", icon: Cpu },
  { name: "Assets", href: "/admin/assets", icon: Factory },
  { name: "Alerts", href: "/admin/alerts", icon: Settings },
]

const superAdminNavigation = [
  { name: "Overview", href: "/superadmin/overview", icon: Shield },
  { name: "Tenants", href: "/superadmin/tenants", icon: Building2 },
  { name: "Licenses", href: "/superadmin/licenses", icon: Key },
  { name: "Devices", href: "/superadmin/devices", icon: Cpu },
]

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  const showOperatorNav = user?.role === "operator" || user?.role === "admin" || user?.role === "superadmin"
  const showAdminNav = user?.role === "admin" || user?.role === "superadmin"
  const showSuperAdminNav = user?.role === "superadmin"

  const showHierarchyTree = pathname === "/" || pathname.startsWith("/operator")

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 border-r border-sidebar-border bg-sidebar flex flex-col">
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-sidebar-primary" />
            <div>
              <h1 className="text-lg font-semibold text-sidebar-foreground">VibMonitor</h1>
              <p className="text-xs text-muted-foreground">Industrial Suite</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          {showOperatorNav && (
            <div className="mb-6">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">Operator</p>
              <ul className="space-y-1">
                {operatorNavigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                          isActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
                        )}
                      >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          {showAdminNav && (
            <div className="mb-6">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">Admin</p>
              <ul className="space-y-1">
                {adminNavigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                          isActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
                        )}
                      >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}

          {showSuperAdminNav && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-3">
                Super Admin
              </p>
              <ul className="space-y-1">
                {superAdminNavigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                          isActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
                        )}
                      >
                        <item.icon className="h-4 w-4" />
                        {item.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          )}
        </nav>

        <div className="p-4 border-t border-sidebar-border space-y-2">
          <div className="text-xs text-muted-foreground">
            <p className="font-medium text-sidebar-foreground mb-1">{user?.name || "User"}</p>
            <p className="truncate capitalize">{user?.role || "Unknown"} Access</p>
          </div>
          <Button variant="outline" size="sm" onClick={logout} className="w-full justify-start gap-2 bg-transparent">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {showHierarchyTree && (
        <aside className="w-64 border-r border-border bg-card flex flex-col">
          <HierarchyTree />
        </aside>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="border-b border-border bg-card">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Plant Context</p>
                <p className="text-sm font-semibold">Manufacturing Facility - North Campus</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Wifi className="h-4 w-4" style={{ color: "var(--status-success)" }} />
                <span className="text-xs text-muted-foreground">Connected</span>
              </div>

              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{user?.name || "User"}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  )
}
