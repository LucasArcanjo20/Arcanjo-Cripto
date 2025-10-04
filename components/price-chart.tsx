"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import type { ChartData } from "@/lib/types"
import { formatPrice } from "@/lib/utils/format"

interface PriceChartProps {
  data: ChartData | null
  title: string
  isLoading?: boolean
}

type TimeFrame = "1" | "7" | "30" | "90" | "365"

export function PriceChart({ data, title, isLoading }: PriceChartProps) {
  const [timeFrame, setTimeFrame] = useState<TimeFrame>("7")

  if (isLoading || !data) {
    return (
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px] flex items-center justify-center">
            <div className="animate-pulse text-muted-foreground">Loading chart...</div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const chartData = data.prices.map(([timestamp, price]) => ({
    timestamp,
    price,
    date: new Date(timestamp).toLocaleDateString(),
  }))

  const timeFrames: { value: TimeFrame; label: string }[] = [
    { value: "1", label: "24H" },
    { value: "7", label: "7D" },
    { value: "30", label: "30D" },
    { value: "90", label: "90D" },
    { value: "365", label: "1Y" },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground">{title}</CardTitle>
          <div className="flex gap-2">
            {timeFrames.map((tf) => (
              <Button
                key={tf.value}
                variant={timeFrame === tf.value ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeFrame(tf.value)}
              >
                {tf.label}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0.01 264)" />
            <XAxis dataKey="date" stroke="oklch(0.60 0.01 264)" tick={{ fill: "oklch(0.60 0.01 264)" }} />
            <YAxis
              stroke="oklch(0.60 0.01 264)"
              tick={{ fill: "oklch(0.60 0.01 264)" }}
              tickFormatter={(value) => formatPrice(value)}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.16 0.01 264)",
                border: "1px solid oklch(0.22 0.01 264)",
                borderRadius: "8px",
                color: "oklch(0.98 0.005 264)",
              }}
              formatter={(value: number) => [formatPrice(value), "Price"]}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="oklch(0.60 0.24 264)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
