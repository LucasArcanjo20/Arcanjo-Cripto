"use client"

import { TrendingUp, TrendingDown, DollarSign, Activity } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { formatCurrency, formatPercentage, getChangeColor } from "@/lib/utils/format"
import type { GlobalMarketData } from "@/lib/types"
import { useLanguage } from "@/lib/contexts/language-context"

interface MarketStatsProps {
  data: GlobalMarketData | null
}

export function MarketStats({ data }: MarketStatsProps) {
  const { t } = useLanguage()

  if (!data) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="bg-card">
            <CardContent className="p-6">
              <div className="h-20 animate-pulse bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const marketCapChange = data.market_cap_change_percentage_24h_usd
  const isPositive = marketCapChange >= 0

  const stats = [
    {
      label: t.marketCapTotal,
      value: formatCurrency(data.total_market_cap.usd),
      change: formatPercentage(marketCapChange),
      icon: DollarSign,
      isPositive,
    },
    {
      label: t.volume24h,
      value: formatCurrency(data.total_volume.usd),
      icon: Activity,
    },
    {
      label: t.btcDominance,
      value: `${data.market_cap_percentage.btc?.toFixed(1)}%`,
      icon: TrendingUp,
    },
    {
      label: t.activeCryptos,
      value: data.active_cryptocurrencies.toLocaleString(),
      icon: TrendingDown,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="bg-card border-border">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-2 text-card-foreground">{stat.value}</p>
                  {stat.change && (
                    <p className={`text-sm font-medium mt-1 ${getChangeColor(marketCapChange)}`}>{stat.change}</p>
                  )}
                </div>
                <div className="ml-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
