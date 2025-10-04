"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpDown, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { CryptoAsset } from "@/lib/types"
import { formatPrice, formatCurrency, formatPercentage, getChangeColor } from "@/lib/utils/format"
import { useLanguage } from "@/lib/contexts/language-context"

interface CryptoTableProps {
  cryptos: CryptoAsset[]
  onSelectCrypto?: (crypto: CryptoAsset) => void
}

type SortField = "market_cap_rank" | "current_price" | "price_change_percentage_24h" | "market_cap" | "total_volume"
type SortDirection = "asc" | "desc"

export function CryptoTable({ cryptos, onSelectCrypto }: CryptoTableProps) {
  const [sortField, setSortField] = useState<SortField>("market_cap_rank")
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc")
  const [limit, setLimit] = useState<number>(50)
  const { t } = useLanguage()

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const sortedCryptos = [...cryptos]
    .sort((a, b) => {
      const aValue = a[sortField] ?? 0
      const bValue = b[sortField] ?? 0
      return sortDirection === "asc" ? aValue - bValue : bValue - aValue
    })
    .slice(0, limit)

  return (
    <Card className="bg-card border-border shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <CardTitle className="text-card-foreground text-xl">{t.topCryptocurrencies}</CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground mr-2">{t.show || "Mostrar"}:</span>
            <Button
              variant={limit === 10 ? "default" : "outline"}
              size="sm"
              onClick={() => setLimit(10)}
              className="h-8"
            >
              Top 10
            </Button>
            <Button
              variant={limit === 50 ? "default" : "outline"}
              size="sm"
              onClick={() => setLimit(50)}
              className="h-8"
            >
              Top 50
            </Button>
            <Button
              variant={limit === 100 ? "default" : "outline"}
              size="sm"
              onClick={() => setLimit(100)}
              className="h-8"
            >
              Top 100
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  #
                </th>
                <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {t.name}
                </th>
                <th className="text-right py-3 px-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort("current_price")}
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground h-auto p-0"
                  >
                    {t.price}
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </th>
                <th className="text-right py-3 px-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort("price_change_percentage_24h")}
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground h-auto p-0"
                  >
                    {t.change24h}
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </th>
                <th className="text-right py-3 px-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort("total_volume")}
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground h-auto p-0"
                  >
                    {t.volume || "Volume 24h"}
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </th>
                <th className="text-right py-3 px-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSort("market_cap")}
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground h-auto p-0"
                  >
                    {t.marketCap}
                    <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </th>
                <th className="text-right py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {t.last7Days}
                </th>
              </tr>
            </thead>
            <tbody>
              {sortedCryptos.map((crypto) => {
                const priceChange = crypto.price_change_percentage_24h
                const isPositive = priceChange >= 0

                return (
                  <tr
                    key={crypto.id}
                    onClick={() => onSelectCrypto?.(crypto)}
                    className="border-b border-border hover:bg-muted/30 cursor-pointer transition-colors"
                  >
                    <td className="py-4 px-4 text-sm text-muted-foreground font-medium">{crypto.market_cap_rank}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <Image
                          src={crypto.image || "/placeholder.svg"}
                          alt={crypto.name}
                          width={28}
                          height={28}
                          className="rounded-full"
                        />
                        <div>
                          <div className="font-semibold text-card-foreground text-sm">{crypto.name}</div>
                          <div className="text-xs text-muted-foreground uppercase">{crypto.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-card-foreground font-medium">
                      {formatPrice(crypto.current_price)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div
                        className={`flex items-center justify-end gap-1 font-semibold text-sm ${getChangeColor(priceChange)}`}
                      >
                        {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                        {formatPercentage(priceChange)}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-card-foreground text-sm">
                      {formatCurrency(crypto.total_volume)}
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-card-foreground text-sm">
                      {formatCurrency(crypto.market_cap)}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex justify-end">
                        <MiniSparkline data={crypto.sparkline_in_7d?.price || []} isPositive={isPositive} />
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

function MiniSparkline({ data, isPositive }: { data: number[]; isPositive: boolean }) {
  if (!data.length) return null

  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100
      const y = 100 - ((value - min) / range) * 100
      return `${x},${y}`
    })
    .join(" ")

  return (
    <svg width="100" height="32" className="overflow-visible">
      <polyline
        points={points}
        fill="none"
        stroke={isPositive ? "oklch(0.55 0.20 150)" : "oklch(0.55 0.25 25)"}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
