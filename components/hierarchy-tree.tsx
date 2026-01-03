"use client"

import { useState } from "react"
import { ChevronRight, ChevronDown, Factory, Box, Cpu } from "lucide-react"
import { cn } from "@/lib/utils"
import { useHierarchy, type HierarchyNode } from "@/lib/hierarchy-context"

function TreeNode({ node, level = 0 }: { node: HierarchyNode; level?: number }) {
  const [isExpanded, setIsExpanded] = useState(true)
  const { selectedNode, setSelectedNode } = useHierarchy()
  const hasChildren = node.children && node.children.length > 0

  const getIcon = () => {
    switch (node.type) {
      case "plant":
        return <Factory className="h-4 w-4" />
      case "asset":
        return <Box className="h-4 w-4" />
      case "device":
        return <Cpu className="h-4 w-4" />
      default:
        return <Box className="h-4 w-4" />
    }
  }

  const isSelected = selectedNode?.id === node.id

  return (
    <div>
      <div
        className={cn(
          "w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors hover:bg-accent/50 cursor-pointer",
          isSelected && "bg-accent text-accent-foreground font-medium",
        )}
        style={{ paddingLeft: `${level * 12 + 12}px` }}
        onClick={() => setSelectedNode(node)}
      >
        {hasChildren && (
          <span
            onClick={(e) => {
              e.stopPropagation()
              setIsExpanded(!isExpanded)
            }}
            className="p-0.5 hover:bg-accent rounded cursor-pointer inline-flex"
          >
            {isExpanded ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
          </span>
        )}
        {!hasChildren && <span className="w-4" />}
        {getIcon()}
        <span className="flex-1 text-left truncate">{node.name}</span>
      </div>

      {hasChildren && isExpanded && (
        <div>
          {node.children?.map((child) => (
            <TreeNode key={child.id} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export function HierarchyTree() {
  const { hierarchyData } = useHierarchy()

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-3 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Asset Hierarchy</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Navigate your facility structure</p>
      </div>
      <div className="p-2">
        {hierarchyData.map((node) => (
          <TreeNode key={node.id} node={node} />
        ))}
      </div>
    </div>
  )
}
