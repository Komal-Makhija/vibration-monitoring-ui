import { AppLayout } from "@/components/app-layout"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search } from "lucide-react"

const machines = [
  { id: 1, name: "Pump A-3", type: "Centrifugal Pump", health: 98, risk: "Low", vibration: "2.3 mm/s", temp: "68°C" },
  {
    id: 2,
    name: "Motor B-7",
    type: "Induction Motor",
    health: 76,
    risk: "Medium",
    vibration: "3.9 mm/s",
    temp: "82°C",
  },
  {
    id: 3,
    name: "Compressor C-12",
    type: "Rotary Compressor",
    health: 94,
    risk: "Low",
    vibration: "2.8 mm/s",
    temp: "71°C",
  },
  { id: 4, name: "Fan D-5", type: "Cooling Fan", health: 88, risk: "Low", vibration: "1.9 mm/s", temp: "65°C" },
  { id: 5, name: "Pump E-2", type: "Centrifugal Pump", health: 62, risk: "High", vibration: "4.8 mm/s", temp: "91°C" },
  {
    id: 6,
    name: "Conveyor F-11",
    type: "Belt Conveyor",
    health: 91,
    risk: "Low",
    vibration: "2.1 mm/s",
    temp: "58°C",
  },
]

export default function OperatorMachinesPage() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Machines</h2>
            <p className="text-muted-foreground">Asset health and telemetry overview</p>
          </div>
          <div className="relative w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search machines..." className="pl-9" />
          </div>
        </div>

        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Machine</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Health</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Vibration</TableHead>
                <TableHead>Temperature</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {machines.map((machine) => (
                <TableRow key={machine.id}>
                  <TableCell className="font-medium">{machine.name}</TableCell>
                  <TableCell className="text-muted-foreground">{machine.type}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-16">
                        <div className="text-lg font-bold font-mono">{machine.health}%</div>
                      </div>
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full transition-all"
                          style={{
                            width: `${machine.health}%`,
                            backgroundColor:
                              machine.health >= 90
                                ? "var(--status-success)"
                                : machine.health >= 70
                                  ? "var(--status-warning)"
                                  : "var(--status-critical)",
                          }}
                        />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      style={{
                        borderColor:
                          machine.risk === "Low"
                            ? "var(--status-success)"
                            : machine.risk === "Medium"
                              ? "var(--status-warning)"
                              : "var(--status-critical)",
                        color:
                          machine.risk === "Low"
                            ? "var(--status-success)"
                            : machine.risk === "Medium"
                              ? "var(--status-warning)"
                              : "var(--status-critical)",
                      }}
                    >
                      {machine.risk}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono">{machine.vibration}</TableCell>
                  <TableCell className="font-mono">{machine.temp}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </AppLayout>
  )
}
