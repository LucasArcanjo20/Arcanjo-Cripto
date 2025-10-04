"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AutoRefreshProps {
  interval?: number
}

export function AutoRefresh({ interval = 60000 }: AutoRefreshProps) {
  const router = useRouter()
  const [countdown, setCountdown] = useState(interval / 1000)
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          handleRefresh()
          return interval / 1000
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [interval])

  const handleRefresh = async () => {
    setIsRefreshing(true)
    router.refresh()
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-muted-foreground">Next update in {countdown}s</span>
      <Button variant="outline" size="sm" onClick={handleRefresh} disabled={isRefreshing}>
        <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
        Refresh
      </Button>
    </div>
  )
}
