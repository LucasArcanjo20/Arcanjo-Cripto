import type { CryptoAsset, ChartData, GlobalMarketData } from "@/lib/types"

const BASE_URL = "https://api.coingecko.com/api/v3"

export async function getTopCryptos(limit = 20): Promise<CryptoAsset[]> {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${limit}&page=1&sparkline=true&price_change_percentage=24h`,
      { next: { revalidate: 60 } },
    )

    if (!response.ok) {
      throw new Error("Failed to fetch crypto data")
    }

    return response.json()
  } catch (error) {
    console.error("[v0] Error fetching top cryptos:", error)
    return []
  }
}

export async function getCryptoChart(coinId: string, days = 7): Promise<ChartData | null> {
  try {
    const response = await fetch(`${BASE_URL}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`, {
      next: { revalidate: 300 },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch chart data")
    }

    return response.json()
  } catch (error) {
    console.error("[v0] Error fetching chart data:", error)
    return null
  }
}

export async function getGlobalMarketData(): Promise<GlobalMarketData | null> {
  try {
    const response = await fetch(`${BASE_URL}/global`, {
      next: { revalidate: 120 },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch global market data")
    }

    const data = await response.json()
    return data.data
  } catch (error) {
    console.error("[v0] Error fetching global market data:", error)
    return null
  }
}

export async function searchCrypto(query: string): Promise<CryptoAsset[]> {
  try {
    const response = await fetch(`${BASE_URL}/search?query=${encodeURIComponent(query)}`)

    if (!response.ok) {
      throw new Error("Failed to search crypto")
    }

    const data = await response.json()
    return data.coins || []
  } catch (error) {
    console.error("[v0] Error searching crypto:", error)
    return []
  }
}
