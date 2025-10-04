"use client"

import { useState, useEffect } from "react"
import { Plus, WalletIcon, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useLanguage } from "@/lib/contexts/language-context"
import type { Wallet, CryptoAsset } from "@/lib/types"
import { formatPrice } from "@/lib/utils/format"
import { PortfolioTracker } from "./portfolio-tracker"

interface WalletManagerProps {
  cryptos: CryptoAsset[]
}

export function WalletManager({ cryptos }: WalletManagerProps) {
  const [wallets, setWallets] = useState<Wallet[]>([])
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [walletName, setWalletName] = useState("")
  const [walletDescription, setWalletDescription] = useState("")
  const { t } = useLanguage()

  useEffect(() => {
    const saved = localStorage.getItem("crypto-wallets")
    if (saved) {
      const loadedWallets = JSON.parse(saved)
      setWallets(loadedWallets)
      if (loadedWallets.length > 0 && !selectedWallet) {
        setSelectedWallet(loadedWallets[0].id)
      }
    } else {
      // Create default wallet
      const defaultWallet: Wallet = {
        id: "default",
        name: t.defaultWallet,
        assets: [],
        createdAt: new Date().toISOString(),
      }
      setWallets([defaultWallet])
      setSelectedWallet("default")
      localStorage.setItem("crypto-wallets", JSON.stringify([defaultWallet]))
    }
  }, [])

  const saveWallets = (newWallets: Wallet[]) => {
    setWallets(newWallets)
    localStorage.setItem("crypto-wallets", JSON.stringify(newWallets))
  }

  const createWallet = () => {
    if (!walletName.trim()) return

    const newWallet: Wallet = {
      id: Date.now().toString(),
      name: walletName,
      description: walletDescription,
      assets: [],
      createdAt: new Date().toISOString(),
    }

    saveWallets([...wallets, newWallet])
    setSelectedWallet(newWallet.id)
    setIsOpen(false)
    setWalletName("")
    setWalletDescription("")
  }

  const deleteWallet = (walletId: string) => {
    const newWallets = wallets.filter((w) => w.id !== walletId)
    saveWallets(newWallets)
    if (selectedWallet === walletId && newWallets.length > 0) {
      setSelectedWallet(newWallets[0].id)
    }
  }

  const currentWallet = wallets.find((w) => w.id === selectedWallet)

  const calculateWalletValue = (wallet: Wallet) => {
    return wallet.assets.reduce((total, asset) => {
      const crypto = cryptos.find((c) => c.id === asset.id)
      if (!crypto) return total
      return total + crypto.current_price * asset.amount
    }, 0)
  }

  const totalPortfolioValue = wallets.reduce((total, wallet) => {
    return total + calculateWalletValue(wallet)
  }, 0)

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-card-foreground flex items-center gap-2">
              <WalletIcon className="h-5 w-5" />
              {t.myWallets}
            </CardTitle>
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  {t.createWallet}
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="text-card-foreground">{t.createWallet}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div>
                    <Label htmlFor="walletName" className="text-card-foreground">
                      {t.walletName}
                    </Label>
                    <Input
                      id="walletName"
                      value={walletName}
                      onChange={(e) => setWalletName(e.target.value)}
                      placeholder="Ex: Trading, Long Term, DeFi"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="walletDescription" className="text-card-foreground">
                      {t.walletDescription}
                    </Label>
                    <Input
                      id="walletDescription"
                      value={walletDescription}
                      onChange={(e) => setWalletDescription(e.target.value)}
                      placeholder={t.walletDescription}
                      className="mt-1"
                    />
                  </div>
                  <Button onClick={createWallet} className="w-full">
                    {t.createWallet}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-6 p-4 bg-primary/10 rounded-lg">
            <p className="text-sm text-muted-foreground mb-1">{t.totalValue}</p>
            <p className="text-3xl font-bold text-foreground">{formatPrice(totalPortfolioValue)}</p>
            <p className="text-sm text-muted-foreground mt-2">
              {wallets.length} {wallets.length === 1 ? "carteira" : "carteiras"}
            </p>
          </div>

          <div className="grid gap-3 mb-6">
            {wallets.map((wallet) => {
              const value = calculateWalletValue(wallet)
              const isSelected = selectedWallet === wallet.id

              return (
                <div
                  key={wallet.id}
                  className={`p-4 rounded-lg border-2 transition-all cursor-pointer ${
                    isSelected ? "border-primary bg-primary/5" : "border-border bg-accent/30 hover:bg-accent/50"
                  }`}
                  onClick={() => setSelectedWallet(wallet.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <WalletIcon className="h-4 w-4 text-primary" />
                        <span className="font-semibold text-card-foreground">{wallet.name}</span>
                      </div>
                      {wallet.description && <p className="text-sm text-muted-foreground mt-1">{wallet.description}</p>}
                      <div className="flex items-center gap-4 mt-2">
                        <div>
                          <p className="text-xs text-muted-foreground">Valor</p>
                          <p className="text-sm font-semibold text-card-foreground">{formatPrice(value)}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Ativos</p>
                          <p className="text-sm font-semibold text-card-foreground">{wallet.assets.length}</p>
                        </div>
                      </div>
                    </div>
                    {wallet.id !== "default" && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteWallet(wallet.id)
                        }}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {currentWallet && <PortfolioTracker cryptos={cryptos} walletId={currentWallet.id} />}
    </div>
  )
}
