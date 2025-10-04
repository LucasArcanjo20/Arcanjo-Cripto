import { TrendingUp } from "lucide-react"
import { getTopCryptos, getGlobalMarketData } from "@/lib/api/coingecko"
import { MarketStats } from "@/components/market-stats"
import { CryptoTable } from "@/components/crypto-table"
import { LanguageToggle } from "@/components/language-toggle"
import { AutoRefresh } from "@/components/auto-refresh"
import { TrendingCoins } from "@/components/trending-coins"
import { MarketDominance } from "@/components/market-dominance"
import { WalletManager } from "@/components/wallet-manager"
import { TransactionHistory } from "@/components/transaction-history"
import { Watchlist } from "@/components/watchlist"
import { PriceAlerts } from "@/components/price-alerts"

export const revalidate = 60

export default async function DashboardPage() {
  const [cryptos, globalData] = await Promise.all([
    getTopCryptos(100), // Fetch 100 coins to allow filtering
    getGlobalMarketData(),
  ])

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Arcanjo Cripto</h1>
                <p className="text-sm text-muted-foreground">Mercado de Criptomoedas</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <LanguageToggle />
              <AutoRefresh interval={60000} />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          <section>
            <MarketStats data={globalData} />
          </section>

          <section>
            <CryptoTable cryptos={cryptos} />
          </section>

          <div className="grid gap-6 lg:grid-cols-2">
            <section>
              <WalletManager cryptos={cryptos} />
            </section>
            <section className="space-y-6">
              <Watchlist cryptos={cryptos} />
              <PriceAlerts cryptos={cryptos} />
            </section>
          </div>

          <section>
            <TransactionHistory cryptos={cryptos} />
          </section>

          <div className="grid gap-6 lg:grid-cols-2">
            <section>
              <TrendingCoins cryptos={cryptos} />
            </section>
            <section>
              <MarketDominance data={globalData} />
            </section>
          </div>
        </div>
      </main>

      <footer className="border-t border-border mt-12 py-6 bg-card">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Dados fornecidos pela API CoinGecko • Atualiza a cada 60 segundos</p>
        </div>
      </footer>
    </div>
  )
}
