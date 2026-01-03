"use client"

import { AppLayout } from "@/components/app-layout"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Download, FileText } from "lucide-react"
import { useHierarchy } from "@/lib/hierarchy-context"

const allReports = [
  {
    id: 1,
    name: "Daily Vibration Summary",
    date: "2025-01-15",
    type: "Automated",
    format: "PDF",
    size: "2.4 MB",
    level: "plant",
  },
  {
    id: 2,
    name: "Weekly Health Report",
    date: "2025-01-14",
    type: "Automated",
    format: "PDF",
    size: "5.1 MB",
    level: "plant",
  },
  {
    id: 3,
    name: "Motor B-7 Performance Analysis",
    date: "2025-01-13",
    type: "Manual",
    format: "Excel",
    size: "3.2 MB",
    level: "asset",
    assetId: "asset-1",
  },
  {
    id: 4,
    name: "Maintenance Recommendations",
    date: "2025-01-12",
    type: "Manual",
    format: "PDF",
    size: "1.8 MB",
    level: "plant",
  },
  {
    id: 5,
    name: "Monthly Trend Analysis",
    date: "2025-01-01",
    type: "Automated",
    format: "PDF",
    size: "8.7 MB",
    level: "plant",
  },
]

export default function OperatorReportsPage() {
  const { selectedNode } = useHierarchy()

  const reports = allReports.filter((report) => {
    if (!selectedNode) return true

    if (selectedNode.type === "plant") {
      return report.level === "plant"
    }

    if (selectedNode.type === "asset") {
      return report.level === "plant" || (report.level === "asset" && report.assetId === selectedNode.id)
    }

    if (selectedNode.type === "device") {
      const parentAsset = selectedNode.parentId
      return report.level === "plant" || (report.level === "asset" && report.assetId === parentAsset)
    }

    return true
  })

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Reports</h2>
            <p className="text-muted-foreground">
              {selectedNode ? `Reports for ${selectedNode.name}` : "Generated reports and analysis documents"}
            </p>
          </div>
          <Button>
            <FileText className="h-4 w-4" />
            Generate Report
          </Button>
        </div>

        <div className="rounded-lg border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report Name</TableHead>
                <TableHead>Generated Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Format</TableHead>
                <TableHead>Size</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium">{report.name}</TableCell>
                  <TableCell className="text-muted-foreground">{report.date}</TableCell>
                  <TableCell>
                    <Badge variant={report.type === "Automated" ? "secondary" : "outline"}>{report.type}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{report.format}</Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{report.size}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm">
                      <Download className="h-3.5 w-3.5 mr-1" />
                      Download
                    </Button>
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
