"use client"

import { useState, useEffect } from "react"
import { Bell, Plus, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useLanguage } from "@/lib/contexts/language-context"
import type { PriceAlert, CryptoAsset } from "@/lib/types"
import { formatPrice } from "@/lib/utils/format"

interface PriceAlertsProps {
  cryptos: CryptoAsset[]
}

export function PriceAlerts({ cryptos }: PriceAlertsProps) {
  const [alerts, setAlerts] = useState<PriceAlert[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    cryptoId: "",
    targetPrice: "",
    condition: "above" as "above" | "below",
  })
  const { t } = useLanguage()

  useEffect(() => {
    const saved = localStorage.getItem("crypto-alerts")
    if (saved) {
      setAlerts(JSON.parse(saved))
    }
  }, [])

  const saveAlerts = (newAlerts: PriceAlert[]) => {
    setAlerts(newAlerts)
    localStorage.setItem("crypto-alerts", JSON.stringify(newAlerts))
  }

  const createAlert = () => {
    if (!formData.cryptoId || !formData.targetPrice) return

    const crypto = cryptos.find((c) => c.id === formData.cryptoId)
    if (!crypto) return

    const newAlert: PriceAlert = {
      id: Date.now().toString(),
      cryptoId: crypto.id,
      cryptoName: crypto.name,
      cryptoSymbol: crypto.symbol,
      targetPrice: Number.parseFloat(formData.targetPrice),
      condition: formData.condition,
      isActive: true,
      createdAt: new Date().toISOString(),
    }

    saveAlerts([...alerts, newAlert])
    setIsOpen(false)
    setFormData({ cryptoId: "", targetPrice: "", condition: "above" })
  }

  const deleteAlert = (id: string) => {
    saveAlerts(alerts.filter((a) => a.id !== id))
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground flex items-center gap-2">
            <Bell className="h-5 w-5" />
            {t.priceAlerts}
          </CardTitle>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                {t.createAlert}
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-card-foreground">{t.createAlert}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label className="text-card-foreground">{t.cryptocurrency}</Label>
                  <select
                    value={formData.cryptoId}
                    onChange={(e) => setFormData({ ...formData, cryptoId: e.target.value })}
                    className="w-full mt-1 p-2 bg-background border border-border rounded-md text-foreground"
                  >
                    <option value="">{t.selectCrypto}</option>
                    {cryptos.map((crypto) => (
                      <option key={crypto.id} value={crypto.id}>
                        {crypto.name} ({crypto.symbol.toUpperCase()}) - {formatPrice(crypto.current_price)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label className="text-card-foreground">{t.condition}</Label>
                  <div className="flex gap-2 mt-2">
                    <Button
                      type="button"
                      variant={formData.condition === "above" ? "default" : "outline"}
                      className="flex-1"
                      onClick={() => setFormData({ ...formData, condition: "above" })}
                    >
                      {t.above}
                    </Button>
                    <Button
                      type="button"
                      variant={formData.condition === "below" ? "default" : "outline"}
                      className="flex-1"
                      onClick={() => setFormData({ ...formData, condition: "below" })}
                    >
                      {t.below}
                    </Button>
                  </div>
                </div>
                <div>
                  <Label className="text-card-foreground">{t.targetPrice}</Label>
                  <Input
                    type="number"
                    step="any"
                    value={formData.targetPrice}
                    onChange={(e) => setFormData({ ...formData, targetPrice: e.target.value })}
                    placeholder="0.00"
                    className="mt-1"
                  />
                </div>
                <Button onClick={createAlert} className="w-full">
                  {t.createAlert}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {alerts.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Bell className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>{t.noAlerts}</p>
          </div>
        ) : (
          <div className="space-y-2">
            {alerts.map((alert) => {
              const crypto = cryptos.find((c) => c.id === alert.cryptoId)
              const isTriggered = crypto
                ? alert.condition === "above"
                  ? crypto.current_price >= alert.targetPrice
                  : crypto.current_price <= alert.targetPrice
                : false

              return (
                <div
                  key={alert.id}
                  className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                    isTriggered ? "bg-primary/20 border-2 border-primary" : "bg-accent/30"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Bell
                      className={`h-4 w-4 ${isTriggered ? "text-primary animate-pulse" : "text-muted-foreground"}`}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-card-foreground">{alert.cryptoName}</span>
                        <span className="text-xs text-muted-foreground uppercase">{alert.cryptoSymbol}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {alert.condition === "above" ? t.above : t.below} {formatPrice(alert.targetPrice)}
                      </div>
                      {crypto && (
                        <div className="text-xs text-muted-foreground mt-1">
                          Preço atual: {formatPrice(crypto.current_price)}
                        </div>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteAlert(alert.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
