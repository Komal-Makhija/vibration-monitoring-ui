"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export type HierarchyLevel = "plant" | "asset" | "device"

export interface HierarchyNode {
  id: string
  name: string
  type: HierarchyLevel
  parentId?: string
  children?: HierarchyNode[]
}

interface HierarchyContextType {
  selectedNode: HierarchyNode | null
  setSelectedNode: (node: HierarchyNode | null) => void
  hierarchyData: HierarchyNode[]
}

const HierarchyContext = createContext<HierarchyContextType | undefined>(undefined)

// Mock hierarchy data
const mockHierarchyData: HierarchyNode[] = [
  {
    id: "plant-1",
    name: "Manufacturing Facility - North Campus",
    type: "plant",
    children: [
      {
        id: "area-1",
        name: "Production Line A",
        type: "asset",
        parentId: "plant-1",
        children: [
          {
            id: "asset-1",
            name: "Motor B-7",
            type: "asset",
            parentId: "area-1",
            children: [
              {
                id: "device-1",
                name: "Sensor VIB-001",
                type: "device",
                parentId: "asset-1",
              },
              {
                id: "device-2",
                name: "Sensor VIB-002",
                type: "device",
                parentId: "asset-1",
              },
            ],
          },
          {
            id: "asset-2",
            name: "Pump A-3",
            type: "asset",
            parentId: "area-1",
            children: [
              {
                id: "device-3",
                name: "Sensor VIB-003",
                type: "device",
                parentId: "asset-2",
              },
            ],
          },
        ],
      },
      {
        id: "area-2",
        name: "Compressor Section",
        type: "asset",
        parentId: "plant-1",
        children: [
          {
            id: "asset-3",
            name: "Compressor C-12",
            type: "asset",
            parentId: "area-2",
            children: [
              {
                id: "device-4",
                name: "Sensor VIB-004",
                type: "device",
                parentId: "asset-3",
              },
            ],
          },
        ],
      },
    ],
  },
]

export function HierarchyProvider({ children }: { children: ReactNode }) {
  const [selectedNode, setSelectedNode] = useState<HierarchyNode | null>(mockHierarchyData[0])

  return (
    <HierarchyContext.Provider
      value={{
        selectedNode,
        setSelectedNode,
        hierarchyData: mockHierarchyData,
      }}
    >
      {children}
    </HierarchyContext.Provider>
  )
}

export function useHierarchy() {
  const context = useContext(HierarchyContext)
  if (context === undefined) {
    throw new Error("useHierarchy must be used within a HierarchyProvider")
  }
  return context
}
