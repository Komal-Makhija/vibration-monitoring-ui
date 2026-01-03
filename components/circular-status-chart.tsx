"use client"

interface CircularStatusChartProps {
  value: number
  total: number
  label: string
  color: string
  size?: "sm" | "md" | "lg"
}

export function CircularStatusChart({ value, total, label, color, size = "md" }: CircularStatusChartProps) {
  const percentage = total > 0 ? (value / total) * 100 : 0
  const sizes = {
    sm: { width: 60, radius: 24, strokeWidth: 6, fontSize: "text-lg" },
    md: { width: 80, radius: 32, strokeWidth: 8, fontSize: "text-2xl" },
    lg: { width: 100, radius: 40, strokeWidth: 10, fontSize: "text-3xl" },
  }

  const { width, radius, strokeWidth, fontSize } = sizes[size]
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width, height: width }}>
        <svg width={width} height={width} className="transform -rotate-90">
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={width / 2}
            cy={width / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.5s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`${fontSize} font-bold`} style={{ color }}>
            {value}
          </div>
        </div>
      </div>
      <div className="text-xs text-white uppercase font-medium text-center">{label}</div>
    </div>
  )
}
