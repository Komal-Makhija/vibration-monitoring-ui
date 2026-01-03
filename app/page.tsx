"use client"

import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Bell, FileText } from "lucide-react"
import { useHierarchy } from "@/lib/hierarchy-context"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CircularStatusChart } from "@/components/circular-status-chart"

export default function OperatorDashboard() {
  const { selectedNode } = useHierarchy()

  if (selectedNode?.type === "plant") {
    return (
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Plant Overview</h2>
            <p className="text-muted-foreground">{selectedNode.name}</p>
          </div>

          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="text-lg">Real Time Device Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <span className="text-sm">Devices</span>
                  <Bell className="h-4 w-4" />
                  <span className="text-sm font-bold">1</span>
                </div>
                <div className="text-3xl font-bold">32</div>
                <div className="flex gap-6 flex-1 justify-around">
                  <CircularStatusChart value={2} total={32} label="Critical" color="var(--status-critical)" size="md" />
                  <CircularStatusChart value={5} total={32} label="Warning" color="var(--status-warning)" size="md" />
                  <CircularStatusChart
                    value={1}
                    total={32}
                    label="Operational"
                    color="var(--status-success)"
                    size="md"
                  />
                  <CircularStatusChart value={31} total={32} label="Idle" color="oklch(0.7 0 0)" size="md" />
                  <CircularStatusChart value={3} total={32} label="Disconnected" color="oklch(0.6 0 0)" size="md" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="text-lg">Auto Diagnostics and Recommendations (ADR)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <span className="text-sm">Assets</span>
                </div>
                <div className="text-3xl font-bold">16</div>
                <div className="flex gap-6 flex-1 justify-around">
                  <CircularStatusChart value={0} total={16} label="Highest Risk" color="rgb(220, 38, 38)" size="md" />
                  <CircularStatusChart value={0} total={16} label="High Risk" color="rgb(239, 68, 68)" size="md" />
                  <CircularStatusChart value={0} total={16} label="Medium Risk" color="rgb(234, 179, 8)" size="md" />
                  <CircularStatusChart value={1} total={16} label="Low Risk" color="rgb(34, 197, 94)" size="md" />
                  <CircularStatusChart value={7} total={16} label="No FFT" color="oklch(0.6 0 0)" size="md" />
                  <CircularStatusChart
                    value={0}
                    total={16}
                    label="Not Configured"
                    color="rgb(168, 85, 247)"
                    size="md"
                  />
                  <CircularStatusChart
                    value={8}
                    total={16}
                    label="Not Operational"
                    color="rgb(59, 130, 246)"
                    size="md"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          {/* End of changes */}

          {/* Alarm Summary & Asset Risk */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Alarm Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Active Alarms</span>
                  <span className="text-2xl font-bold" style={{ color: "var(--status-critical)" }}>
                    12
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Acknowledged</span>
                  <span className="text-2xl font-bold" style={{ color: "var(--status-warning)" }}>
                    8
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Resolved Today</span>
                  <span className="text-2xl font-bold text-muted-foreground">15</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Asset Risk Distribution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">High Risk</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-1/4 bg-status-critical rounded-full" />
                    </div>
                    <span className="text-sm font-medium">25%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Medium Risk</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-1/3 bg-status-warning rounded-full" />
                    </div>
                    <span className="text-sm font-medium">33%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Low Risk</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-32 bg-muted rounded-full overflow-hidden">
                      <div className="h-full w-10/12 bg-status-success rounded-full" />
                    </div>
                    <span className="text-sm font-medium">42%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="flex gap-4">
            <Link href="/operator/reports">
              <Button variant="outline" className="gap-2 bg-transparent">
                <FileText className="h-4 w-4" />
                View Reports
              </Button>
            </Link>
            <Link href="/operator/alerts">
              <Button variant="outline" className="gap-2 bg-transparent">
                <Bell className="h-4 w-4" />
                View Alarms
              </Button>
            </Link>
          </div>
        </div>
      </AppLayout>
    )
  }

  if (selectedNode?.type === "asset") {
    return (
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Asset Overview</h2>
            <p className="text-muted-foreground">{selectedNode.name}</p>
          </div>

          {/* Asset Health & Faults */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Asset Health Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <svg className="w-32 h-32">
                      <circle cx="64" cy="64" r="56" fill="none" stroke="var(--muted)" strokeWidth="8" />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        fill="none"
                        stroke="var(--status-warning)"
                        strokeWidth="8"
                        strokeDasharray="351.86"
                        strokeDashoffset="87.96"
                        strokeLinecap="round"
                        transform="rotate(-90 64 64)"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-3xl font-bold" style={{ color: "var(--status-warning)" }}>
                          76%
                        </div>
                        <div className="text-xs text-muted-foreground">Health</div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground text-center mt-4">Elevated vibration detected</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Fault Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                  <span className="text-sm">Imbalance</span>
                  <Badge
                    variant="outline"
                    style={{ borderColor: "var(--status-warning)", color: "var(--status-warning)" }}
                  >
                    Detected
                  </Badge>
                </div>
                <div className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                  <span className="text-sm">Misalignment</span>
                  <Badge variant="outline">Normal</Badge>
                </div>
                <div className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                  <span className="text-sm">Bearing Wear</span>
                  <Badge variant="outline">Normal</Badge>
                </div>
                <div className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                  <span className="text-sm">Looseness</span>
                  <Badge variant="outline">Normal</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Linked Devices */}
          <Card>
            <CardHeader>
              <CardTitle>Linked Devices</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {selectedNode.children?.map((device) => (
                  <div key={device.id} className="flex items-center justify-between p-3 rounded-md border">
                    <div className="flex items-center gap-3">
                      <Activity className="h-4 w-4" style={{ color: "var(--status-success)" }} />
                      <span className="text-sm font-medium">{device.name}</span>
                    </div>
                    <Badge style={{ backgroundColor: "var(--status-success)", color: "white" }}>Online</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    )
  }

  if (selectedNode?.type === "device") {
    return (
      <AppLayout>
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Device Monitor</h2>
            <p className="text-muted-foreground">{selectedNode.name}</p>
          </div>

          {/* Real-time RMS Values */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">RMS Velocity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">X-Axis</span>
                  <span className="text-2xl font-mono font-bold">2.34</span>
                  <span className="text-xs text-muted-foreground">mm/s</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">Y-Axis</span>
                  <span className="text-2xl font-mono font-bold">1.89</span>
                  <span className="text-xs text-muted-foreground">mm/s</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">Z-Axis</span>
                  <span className="text-2xl font-mono font-bold">3.12</span>
                  <span className="text-xs text-muted-foreground">mm/s</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Temperature</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <svg className="w-24 h-24">
                      <circle cx="48" cy="48" r="40" fill="none" stroke="var(--muted)" strokeWidth="6" />
                      <circle
                        cx="48"
                        cy="48"
                        r="40"
                        fill="none"
                        stroke="var(--status-success)"
                        strokeWidth="6"
                        strokeDasharray="251.2"
                        strokeDashoffset="125.6"
                        strokeLinecap="round"
                        transform="rotate(-90 48 48)"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold">68.5</div>
                        <div className="text-xs text-muted-foreground">°C</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-4">
                  <span>Min: 45°C</span>
                  <span>Max: 85°C</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Additional Metrics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">Acceleration</span>
                  <span className="text-2xl font-mono font-bold">0.45</span>
                  <span className="text-xs text-muted-foreground">g</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">Noise</span>
                  <span className="text-2xl font-mono font-bold">72</span>
                  <span className="text-xs text-muted-foreground">dB</span>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="text-sm text-muted-foreground">RPM</span>
                  <span className="text-2xl font-mono font-bold">1,785</span>
                  <span className="text-xs text-muted-foreground">rpm</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Threshold Status */}
          <Card>
            <CardHeader>
              <CardTitle>Threshold Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--status-success)" }} />
                  <span className="text-sm">Operational: &lt; 2.5 mm/s</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--status-warning)" }} />
                  <span className="text-sm">Warning: 2.5 - 4.5 mm/s</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--status-critical)" }} />
                  <span className="text-sm">Critical: &gt; 4.5 mm/s</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Multi-parameter Trend Chart */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Parameter Trends</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  1h
                </Button>
                <Button variant="outline" size="sm">
                  24h
                </Button>
                <Button variant="outline" size="sm">
                  7d
                </Button>
                <Button variant="outline" size="sm">
                  Custom
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center border rounded-md bg-muted/20">
                <p className="text-sm text-muted-foreground">Multi-parameter trend chart visualization</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    )
  }

  return null
}
