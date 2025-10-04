"use client"

import Image from "next/image"
import { TrendingUp, Flame } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CryptoAsset } from "@/lib/types"
import { formatPrice, formatPercentage, getChangeColor } from "@/lib/utils/format"
import { useLanguage } from "@/lib/contexts/language-context"

interface TrendingCoinsProps {
  cryptos: CryptoAsset[]
}

export function TrendingCoins({ cryptos }: TrendingCoinsProps) {
  const { t } = useLanguage()

  // Get top 5 gainers
  const topGainers = [...cryptos]
    .sort((a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0))
    .slice(0, 5)

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-card-foreground">
          <Flame className="h-5 w-5 text-orange-500" />
          {t.topGainers}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {topGainers.map((crypto, index) => {
            const priceChange = crypto.price_change_percentage_24h || 0

            return (
              <div
                key={crypto.id}
                className="flex items-center justify-between p-3 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-muted-foreground w-6">#{index + 1}</span>
                  <Image
                    src={crypto.image || "/placeholder.svg"}
                    alt={crypto.name}
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                  <div>
                    <div className="font-semibold text-card-foreground">{crypto.name}</div>
                    <div className="text-sm text-muted-foreground uppercase">{crypto.symbol}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-card-foreground">{formatPrice(crypto.current_price)}</div>
                  <div className={`text-sm font-semibold flex items-center gap-1 ${getChangeColor(priceChange)}`}>
                    <TrendingUp className="h-3 w-3" />
                    {formatPercentage(priceChange)}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
