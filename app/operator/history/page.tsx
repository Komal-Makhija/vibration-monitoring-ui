"use client"

import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"

const vibrationData = [
  { time: "00:00", x: 2.1, y: 1.8, z: 2.9 },
  { time: "04:00", x: 2.3, y: 1.9, z: 3.1 },
  { time: "08:00", x: 2.4, y: 2.0, z: 3.2 },
  { time: "12:00", x: 2.6, y: 2.2, z: 3.4 },
  { time: "16:00", x: 2.5, y: 2.1, z: 3.3 },
  { time: "20:00", x: 2.3, y: 1.9, z: 3.0 },
  { time: "24:00", x: 2.2, y: 1.8, z: 2.9 },
]

const temperatureData = [
  { time: "00:00", temp: 65 },
  { time: "04:00", temp: 67 },
  { time: "08:00", temp: 70 },
  { time: "12:00", temp: 73 },
  { time: "16:00", temp: 71 },
  { time: "20:00", temp: 68 },
  { time: "24:00", temp: 66 },
]

export default function OperatorHistoryPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">History</h2>
            <p className="text-muted-foreground">Historical trends and analysis</p>
          </div>
          <div className="flex items-center gap-3">
            <Select defaultValue="pump-a3">
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select asset" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pump-a3">Pump A-3</SelectItem>
                <SelectItem value="motor-b7">Motor B-7</SelectItem>
                <SelectItem value="compressor-c12">Compressor C-12</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="24h">
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Time range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24h</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>RMS Velocity Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={vibrationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  label={{ value: "mm/s", angle: -90, position: "insideLeft" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="x" stroke="#3b82f6" name="X-Axis" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="y" stroke="#10b981" name="Y-Axis" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="z" stroke="#f59e0b" name="Z-Axis" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Temperature Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={temperatureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  label={{ value: "°C", angle: -90, position: "insideLeft" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="temp" stroke="#ef4444" name="Temperature" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
