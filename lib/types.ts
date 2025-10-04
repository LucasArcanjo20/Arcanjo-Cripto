export interface CryptoAsset {
  id: string
  symbol: string
  name: string
  image: string
  current_price: number
  market_cap: number
  market_cap_rank: number
  fully_diluted_valuation: number | null
  total_volume: number
  high_24h: number
  low_24h: number
  price_change_24h: number
  price_change_percentage_24h: number
  market_cap_change_24h: number
  market_cap_change_percentage_24h: number
  circulating_supply: number
  total_supply: number | null
  max_supply: number | null
  ath: number
  ath_change_percentage: number
  ath_date: string
  atl: number
  atl_change_percentage: number
  atl_date: string
  last_updated: string
  sparkline_in_7d?: {
    price: number[]
  }
}

export interface ChartData {
  prices: [number, number][]
  market_caps: [number, number][]
  total_volumes: [number, number][]
}

export interface GlobalMarketData {
  total_market_cap: { [key: string]: number }
  total_volume: { [key: string]: number }
  market_cap_percentage: { [key: string]: number }
  market_cap_change_percentage_24h_usd: number
  active_cryptocurrencies: number
}

export interface PortfolioAsset {
  id: string
  symbol: string
  name: string
  amount: number
  buyPrice: number
}

export interface Wallet {
  id: string
  name: string
  description?: string
  assets: PortfolioAsset[]
  createdAt: string
}

export interface Transaction {
  id: string
  type: "buy" | "sell"
  cryptoId: string
  cryptoName: string
  cryptoSymbol: string
  amount: number
  price: number
  total: number
  date: string
  notes?: string
}

export interface WatchlistItem {
  id: string
  name: string
  symbol: string
  addedAt: string
}

export interface PriceAlert {
  id: string
  cryptoId: string
  cryptoName: string
  cryptoSymbol: string
  targetPrice: number
  condition: "above" | "below"
  isActive: boolean
  createdAt: string
}
