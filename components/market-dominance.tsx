"use client"

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { GlobalMarketData } from "@/lib/types"
import { useLanguage } from "@/lib/contexts/language-context"

interface MarketDominanceProps {
  data: GlobalMarketData | null
}

const COLORS = ["#3b82f6", "#f59e0b", "#10b981", "#8b5cf6", "#6b7280"]

export function MarketDominance({ data }: MarketDominanceProps) {
  const { t } = useLanguage()

  if (!data) return null

  const chartData = [
    { name: "Bitcoin", value: data.market_cap_percentage.btc || 0 },
    { name: "Ethereum", value: data.market_cap_percentage.eth || 0 },
    {
      name: t.activeCryptos,
      value: 100 - (data.market_cap_percentage.btc || 0) - (data.market_cap_percentage.eth || 0),
    },
  ]

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">Dominância de Mercado</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => `${value.toFixed(2)}%`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
