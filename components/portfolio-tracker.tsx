"use client"

import { useState, useEffect } from "react"
import { Plus, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import type { PortfolioAsset, CryptoAsset, Wallet } from "@/lib/types"
import { formatPrice, formatPercentage, getChangeColor } from "@/lib/utils/format"
import { useLanguage } from "@/lib/contexts/language-context"
import { AssetAllocation } from "./asset-allocation"

interface PortfolioTrackerProps {
  cryptos: CryptoAsset[]
  walletId: string
}

export function PortfolioTracker({ cryptos, walletId }: PortfolioTrackerProps) {
  const [wallets, setWallets] = useState<Wallet[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [selectedCrypto, setSelectedCrypto] = useState("")
  const [amount, setAmount] = useState("")
  const [buyPrice, setBuyPrice] = useState("")
  const { t } = useLanguage()

  useEffect(() => {
    const saved = localStorage.getItem("crypto-wallets")
    if (saved) {
      setWallets(JSON.parse(saved))
    }
  }, [])

  const currentWallet = wallets.find((w) => w.id === walletId)
  const portfolio = currentWallet?.assets || []

  const saveWallets = (newWallets: Wallet[]) => {
    setWallets(newWallets)
    localStorage.setItem("crypto-wallets", JSON.stringify(newWallets))
  }

  const addAsset = () => {
    if (!selectedCrypto || !amount || !buyPrice || !currentWallet) return

    const crypto = cryptos.find((c) => c.id === selectedCrypto)
    if (!crypto) return

    const newAsset: PortfolioAsset = {
      id: crypto.id,
      symbol: crypto.symbol,
      name: crypto.name,
      amount: Number.parseFloat(amount),
      buyPrice: Number.parseFloat(buyPrice),
    }

    const updatedWallets = wallets.map((w) => (w.id === walletId ? { ...w, assets: [...w.assets, newAsset] } : w))

    saveWallets(updatedWallets)
    setIsOpen(false)
    setSelectedCrypto("")
    setAmount("")
    setBuyPrice("")
  }

  const removeAsset = (index: number) => {
    if (!currentWallet) return

    const updatedWallets = wallets.map((w) =>
      w.id === walletId ? { ...w, assets: w.assets.filter((_, i) => i !== index) } : w,
    )

    saveWallets(updatedWallets)
  }

  const calculatePortfolioValue = () => {
    return portfolio.reduce((total, asset) => {
      const crypto = cryptos.find((c) => c.id === asset.id)
      if (!crypto) return total
      return total + crypto.current_price * asset.amount
    }, 0)
  }

  const calculateTotalInvested = () => {
    return portfolio.reduce((total, asset) => {
      return total + asset.buyPrice * asset.amount
    }, 0)
  }

  const totalValue = calculatePortfolioValue()
  const totalInvested = calculateTotalInvested()
  const totalProfitLoss = totalValue - totalInvested
  const totalProfitLossPercentage = totalInvested > 0 ? (totalProfitLoss / totalInvested) * 100 : 0

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-card-foreground">{currentWallet?.name}</CardTitle>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  {t.addAsset}
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="text-card-foreground">{t.addCryptoAsset}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div>
                    <Label htmlFor="crypto" className="text-card-foreground">
                      {t.cryptocurrency}
                    </Label>
                    <select
                      id="crypto"
                      value={selectedCrypto}
                      onChange={(e) => setSelectedCrypto(e.target.value)}
                      className="w-full mt-1 p-2 bg-background border border-border rounded-md text-foreground"
                    >
                      <option value="">{t.selectCrypto}</option>
                      {cryptos.map((crypto) => (
                        <option key={crypto.id} value={crypto.id}>
                          {crypto.name} ({crypto.symbol.toUpperCase()})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="amount" className="text-card-foreground">
                      {t.amount}
                    </Label>
                    <Input
                      id="amount"
                      type="number"
                      step="any"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="buyPrice" className="text-card-foreground">
                      {t.buyPrice}
                    </Label>
                    <Input
                      id="buyPrice"
                      type="number"
                      step="any"
                      value={buyPrice}
                      onChange={(e) => setBuyPrice(e.target.value)}
                      placeholder="0.00"
                      className="mt-1"
                    />
                  </div>
                  <Button onClick={addAsset} className="w-full">
                    {t.addToPortfolio}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          {portfolio.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p>{t.noAssets}</p>
              <p className="text-sm mt-2">{t.startTracking}</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-accent/50 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">{t.totalValue}</p>
                  <p className="text-2xl font-bold text-card-foreground">{formatPrice(totalValue)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.totalInvested}</p>
                  <p className="text-2xl font-bold text-card-foreground">{formatPrice(totalInvested)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.profitLoss}</p>
                  <p className={`text-2xl font-bold ${getChangeColor(totalProfitLoss)}`}>
                    {formatPrice(totalProfitLoss)}
                  </p>
                  <p className={`text-sm font-medium ${getChangeColor(totalProfitLoss)}`}>
                    {formatPercentage(totalProfitLossPercentage)}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {portfolio.map((asset, index) => {
                  const crypto = cryptos.find((c) => c.id === asset.id)
                  if (!crypto) return null

                  const currentValue = crypto.current_price * asset.amount
                  const invested = asset.buyPrice * asset.amount
                  const profitLoss = currentValue - invested
                  const profitLossPercentage = (profitLoss / invested) * 100

                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-card-foreground">{asset.name}</span>
                          <span className="text-sm text-muted-foreground uppercase">{asset.symbol}</span>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          {asset.amount} × {formatPrice(crypto.current_price)}
                        </div>
                      </div>
                      <div className="text-right mr-4">
                        <div className="font-semibold text-card-foreground">{formatPrice(currentValue)}</div>
                        <div className={`text-sm font-medium ${getChangeColor(profitLoss)}`}>
                          {formatPrice(profitLoss)} ({formatPercentage(profitLossPercentage)})
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeAsset(index)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )
                })}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {portfolio.length > 0 && <AssetAllocation cryptos={cryptos} portfolio={portfolio} />}
    </div>
  )
}
