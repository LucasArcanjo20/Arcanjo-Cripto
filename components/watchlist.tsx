"use client"

import { useState, useEffect } from "react"
import { Star, X } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/lib/contexts/language-context"
import type { WatchlistItem, CryptoAsset } from "@/lib/types"
import { formatPrice, formatPercentage, getChangeColor } from "@/lib/utils/format"

interface WatchlistProps {
  cryptos: CryptoAsset[]
}

export function Watchlist({ cryptos }: WatchlistProps) {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([])
  const { t } = useLanguage()

  useEffect(() => {
    const saved = localStorage.getItem("crypto-watchlist")
    if (saved) {
      setWatchlist(JSON.parse(saved))
    }
  }, [])

  const saveWatchlist = (newWatchlist: WatchlistItem[]) => {
    setWatchlist(newWatchlist)
    localStorage.setItem("crypto-watchlist", JSON.stringify(newWatchlist))
  }

  const addToWatchlist = (crypto: CryptoAsset) => {
    const exists = watchlist.find((item) => item.id === crypto.id)
    if (exists) return

    const newItem: WatchlistItem = {
      id: crypto.id,
      name: crypto.name,
      symbol: crypto.symbol,
      addedAt: new Date().toISOString(),
    }

    saveWatchlist([...watchlist, newItem])
  }

  const removeFromWatchlist = (id: string) => {
    saveWatchlist(watchlist.filter((item) => item.id !== id))
  }

  const isInWatchlist = (id: string) => {
    return watchlist.some((item) => item.id === id)
  }

  const watchlistCryptos = cryptos.filter((crypto) => isInWatchlist(crypto.id))

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground flex items-center gap-2">
          <Star className="h-5 w-5 text-yellow-500" />
          {t.watchlist}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {watchlistCryptos.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Star className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>{t.noWatchlist}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {watchlistCryptos.map((crypto) => (
              <div
                key={crypto.id}
                className="flex items-center justify-between p-3 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img src={crypto.image || "/placeholder.svg"} alt={crypto.name} className="w-8 h-8 rounded-full" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-card-foreground">{crypto.name}</span>
                      <span className="text-xs text-muted-foreground uppercase">{crypto.symbol}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">{formatPrice(crypto.current_price)}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className={`text-sm font-semibold ${getChangeColor(crypto.price_change_percentage_24h)}`}>
                      {formatPercentage(crypto.price_change_percentage_24h)}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFromWatchlist(crypto.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
