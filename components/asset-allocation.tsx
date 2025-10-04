"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { useLanguage } from "@/lib/contexts/language-context"
import type { CryptoAsset, PortfolioAsset } from "@/lib/types"
import { formatPrice, formatPercentage } from "@/lib/utils/format"

interface AssetAllocationProps {
  cryptos: CryptoAsset[]
  portfolio: PortfolioAsset[]
}

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"]

export function AssetAllocation({ cryptos, portfolio }: AssetAllocationProps) {
  const { t } = useLanguage()

  const allocationData = portfolio
    .map((asset, index) => {
      const crypto = cryptos.find((c) => c.id === asset.id)
      if (!crypto) return null

      const value = crypto.current_price * asset.amount
      return {
        name: asset.name,
        symbol: asset.symbol,
        value,
        color: COLORS[index % COLORS.length],
      }
    })
    .filter(Boolean)

  const totalValue = allocationData.reduce((sum, item) => sum + (item?.value || 0), 0)

  const chartData = allocationData.map((item) => ({
    ...item,
    percentage: ((item?.value || 0) / totalValue) * 100,
  }))

  if (portfolio.length === 0) {
    return null
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">{t.assetAllocation}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ percentage }) => `${percentage.toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload
                    return (
                      <div className="bg-card border border-border p-3 rounded-lg shadow-lg">
                        <p className="font-semibold text-card-foreground">
                          {data.name} ({data.symbol.toUpperCase()})
                        </p>
                        <p className="text-sm text-muted-foreground">{formatPrice(data.value)}</p>
                        <p className="text-sm text-primary">{formatPercentage(data.percentage)}</p>
                      </div>
                    )
                  }
                  return null
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 space-y-2">
          {chartData.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-accent/30 rounded">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm font-medium text-card-foreground">
                  {item.name} ({item.symbol.toUpperCase()})
                </span>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-card-foreground">{formatPrice(item.value)}</p>
                <p className="text-xs text-muted-foreground">{formatPercentage(item.percentage)}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
