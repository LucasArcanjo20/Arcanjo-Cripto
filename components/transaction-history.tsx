"use client"

import { useState, useEffect } from "react"
import { Plus, TrendingUp, TrendingDown, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useLanguage } from "@/lib/contexts/language-context"
import type { Transaction, CryptoAsset } from "@/lib/types"
import { formatPrice } from "@/lib/utils/format"

interface TransactionHistoryProps {
  cryptos: CryptoAsset[]
}

export function TransactionHistory({ cryptos }: TransactionHistoryProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    type: "buy" as "buy" | "sell",
    cryptoId: "",
    amount: "",
    price: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  })
  const { t } = useLanguage()

  useEffect(() => {
    const saved = localStorage.getItem("crypto-transactions")
    if (saved) {
      setTransactions(JSON.parse(saved))
    }
  }, [])

  const saveTransactions = (newTransactions: Transaction[]) => {
    setTransactions(newTransactions)
    localStorage.setItem("crypto-transactions", JSON.stringify(newTransactions))
  }

  const addTransaction = () => {
    if (!formData.cryptoId || !formData.amount || !formData.price) return

    const crypto = cryptos.find((c) => c.id === formData.cryptoId)
    if (!crypto) return

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: formData.type,
      cryptoId: crypto.id,
      cryptoName: crypto.name,
      cryptoSymbol: crypto.symbol,
      amount: Number.parseFloat(formData.amount),
      price: Number.parseFloat(formData.price),
      total: Number.parseFloat(formData.amount) * Number.parseFloat(formData.price),
      date: formData.date,
      notes: formData.notes,
    }

    saveTransactions([newTransaction, ...transactions])
    setIsOpen(false)
    setFormData({
      type: "buy",
      cryptoId: "",
      amount: "",
      price: "",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    })
  }

  const totalBought = transactions.filter((t) => t.type === "buy").reduce((sum, t) => sum + t.total, 0)

  const totalSold = transactions.filter((t) => t.type === "sell").reduce((sum, t) => sum + t.total, 0)

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-card-foreground">{t.transactionHistory}</CardTitle>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4 mr-2" />
                {t.addTransaction}
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border">
              <DialogHeader>
                <DialogTitle className="text-card-foreground">{t.addTransaction}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label className="text-card-foreground">{t.transactionType}</Label>
                  <div className="flex gap-2 mt-2">
                    <Button
                      type="button"
                      variant={formData.type === "buy" ? "default" : "outline"}
                      className="flex-1"
                      onClick={() => setFormData({ ...formData, type: "buy" })}
                    >
                      <TrendingUp className="h-4 w-4 mr-2" />
                      {t.buy}
                    </Button>
                    <Button
                      type="button"
                      variant={formData.type === "sell" ? "default" : "outline"}
                      className="flex-1"
                      onClick={() => setFormData({ ...formData, type: "sell" })}
                    >
                      <TrendingDown className="h-4 w-4 mr-2" />
                      {t.sell}
                    </Button>
                  </div>
                </div>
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
                        {crypto.name} ({crypto.symbol.toUpperCase()})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-card-foreground">{t.amount}</Label>
                    <Input
                      type="number"
                      step="any"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      placeholder="0.00"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label className="text-card-foreground">{t.price}</Label>
                    <Input
                      type="number"
                      step="any"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="0.00"
                      className="mt-1"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-card-foreground">{t.date}</Label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label className="text-card-foreground">{t.notes}</Label>
                  <Input
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder={t.notes}
                    className="mt-1"
                  />
                </div>
                <Button onClick={addTransaction} className="w-full">
                  {t.addTransaction}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-accent/50 rounded-lg">
          <div>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              Total Comprado
            </p>
            <p className="text-xl font-bold text-green-500">{formatPrice(totalBought)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-red-500" />
              Total Vendido
            </p>
            <p className="text-xl font-bold text-red-500">{formatPrice(totalSold)}</p>
          </div>
        </div>

        {transactions.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>{t.noTransactions}</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-3 bg-accent/30 rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${transaction.type === "buy" ? "bg-green-500/10" : "bg-red-500/10"}`}>
                    {transaction.type === "buy" ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-card-foreground">{transaction.cryptoName}</span>
                      <span className="text-xs text-muted-foreground uppercase">{transaction.cryptoSymbol}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {transaction.amount} × {formatPrice(transaction.price)}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {new Date(transaction.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-semibold ${transaction.type === "buy" ? "text-red-500" : "text-green-500"}`}>
                    {transaction.type === "buy" ? "-" : "+"}
                    {formatPrice(transaction.total)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
