export type Language = "pt" | "en"

export const translations = {
  pt: {
    // Header
    appName: "Arcanjo Cripto",
    appDescription: "Mercado de Criptomoedas",

    // Navigation
    overview: "Visão Geral",
    portfolio: "Portfólio",
    trending: "Em Alta",

    // Market Stats
    marketCapTotal: "Cap. de Mercado Total",
    volume24h: "Volume 24h",
    btcDominance: "Dominância BTC",
    activeCryptos: "Criptos Ativas",

    // Table Headers
    rank: "Rank",
    name: "Nome",
    price: "Preço",
    change24h: "24h %",
    marketCap: "Cap. de Mercado",
    volume: "Volume 24h",
    last7Days: "Últimos 7 Dias",
    show: "Mostrar",

    // Portfolio
    myPortfolio: "Meu Portfólio",
    addAsset: "Adicionar Ativo",
    totalValue: "Valor Total",
    totalInvested: "Total Investido",
    profitLoss: "Lucro/Prejuízo",
    noAssets: "Nenhum ativo no seu portfólio ainda.",
    startTracking: "Clique em 'Adicionar Ativo' para começar a rastrear seus investimentos.",

    // Add Asset Dialog
    addCryptoAsset: "Adicionar Ativo Cripto",
    cryptocurrency: "Criptomoeda",
    selectCrypto: "Selecione uma criptomoeda",
    amount: "Quantidade",
    buyPrice: "Preço de Compra (USD)",
    addToPortfolio: "Adicionar ao Portfólio",

    // Charts
    priceChart: "Gráfico de Preço",
    bitcoinPriceChart: "Gráfico de Preço do Bitcoin",

    // Trending
    trendingCoins: "Moedas em Alta",
    topGainers: "Maiores Altas",
    topLosers: "Maiores Quedas",

    // Footer
    dataProvider: "Dados fornecidos pela API CoinGecko • Atualiza a cada 60 segundos",
    builtWith: "Construído com Next.js, Recharts e Tailwind CSS",

    // Common
    loading: "Carregando...",
    error: "Erro ao carregar dados",
    refresh: "Atualizar",
    autoRefresh: "Atualização Automática",
    topCryptocurrencies: "Principais Criptomoedas",

    // Wallets
    myWallets: "Minhas Carteiras",
    createWallet: "Criar Carteira",
    walletName: "Nome da Carteira",
    walletDescription: "Descrição (opcional)",
    defaultWallet: "Carteira Principal",
    editWallet: "Editar Carteira",
    deleteWallet: "Excluir Carteira",

    // Transactions
    transactions: "Transações",
    transactionHistory: "Histórico de Transações",
    addTransaction: "Adicionar Transação",
    transactionType: "Tipo de Transação",
    buy: "Compra",
    sell: "Venda",
    date: "Data",
    notes: "Notas",
    noTransactions: "Nenhuma transação registrada ainda.",

    // Watchlist
    watchlist: "Lista de Observação",
    addToWatchlist: "Adicionar à Lista",
    removeFromWatchlist: "Remover da Lista",
    noWatchlist: "Sua lista de observação está vazia.",

    // Alerts
    priceAlerts: "Alertas de Preço",
    createAlert: "Criar Alerta",
    targetPrice: "Preço Alvo",
    condition: "Condição",
    above: "Acima de",
    below: "Abaixo de",
    activeAlerts: "Alertas Ativos",
    noAlerts: "Nenhum alerta configurado.",

    // Asset Allocation
    assetAllocation: "Alocação de Ativos",
    diversification: "Diversificação",

    // Performance
    performance: "Performance",
    dailyChange: "Variação Diária",
    weeklyChange: "Variação Semanal",
    monthlyChange: "Variação Mensal",
    allTimeHigh: "Máxima Histórica",
    allTimeLow: "Mínima Histórica",

    // Navigation
    dashboard: "Dashboard",
    wallets: "Carteiras",
    history: "Histórico",
    alerts: "Alertas",
    settings: "Configurações",
  },
  en: {
    // Header
    appName: "Arcanjo Cripto",
    appDescription: "Cryptocurrency Market",

    // Navigation
    overview: "Overview",
    portfolio: "Portfolio",
    trending: "Trending",

    // Market Stats
    marketCapTotal: "Total Market Cap",
    volume24h: "24h Volume",
    btcDominance: "BTC Dominance",
    activeCryptos: "Active Cryptos",

    // Table Headers
    rank: "Rank",
    name: "Name",
    price: "Price",
    change24h: "24h %",
    marketCap: "Market Cap",
    volume: "24h Volume",
    last7Days: "Last 7 Days",
    show: "Show",

    // Portfolio
    myPortfolio: "My Portfolio",
    addAsset: "Add Asset",
    totalValue: "Total Value",
    totalInvested: "Total Invested",
    profitLoss: "Profit/Loss",
    noAssets: "No assets in your portfolio yet.",
    startTracking: "Click 'Add Asset' to start tracking your investments.",

    // Add Asset Dialog
    addCryptoAsset: "Add Crypto Asset",
    cryptocurrency: "Cryptocurrency",
    selectCrypto: "Select a cryptocurrency",
    amount: "Amount",
    buyPrice: "Buy Price (USD)",
    addToPortfolio: "Add to Portfolio",

    // Charts
    priceChart: "Price Chart",
    bitcoinPriceChart: "Bitcoin Price Chart",

    // Trending
    trendingCoins: "Trending Coins",
    topGainers: "Top Gainers",
    topLosers: "Top Losers",

    // Footer
    dataProvider: "Data provided by CoinGecko API • Updates every 60 seconds",
    builtWith: "Built with Next.js, Recharts, and Tailwind CSS",

    // Common
    loading: "Loading...",
    error: "Error loading data",
    refresh: "Refresh",
    autoRefresh: "Auto Refresh",
    topCryptocurrencies: "Top Cryptocurrencies",

    // Wallets
    myWallets: "My Wallets",
    createWallet: "Create Wallet",
    walletName: "Wallet Name",
    walletDescription: "Description (optional)",
    defaultWallet: "Main Wallet",
    editWallet: "Edit Wallet",
    deleteWallet: "Delete Wallet",

    // Transactions
    transactions: "Transactions",
    transactionHistory: "Transaction History",
    addTransaction: "Add Transaction",
    transactionType: "Transaction Type",
    buy: "Buy",
    sell: "Sell",
    date: "Date",
    notes: "Notes",
    noTransactions: "No transactions recorded yet.",

    // Watchlist
    watchlist: "Watchlist",
    addToWatchlist: "Add to Watchlist",
    removeFromWatchlist: "Remove from Watchlist",
    noWatchlist: "Your watchlist is empty.",

    // Alerts
    priceAlerts: "Price Alerts",
    createAlert: "Create Alert",
    targetPrice: "Target Price",
    condition: "Condition",
    above: "Above",
    below: "Below",
    activeAlerts: "Active Alerts",
    noAlerts: "No alerts configured.",

    // Asset Allocation
    assetAllocation: "Asset Allocation",
    diversification: "Diversification",

    // Performance
    performance: "Performance",
    dailyChange: "Daily Change",
    weeklyChange: "Weekly Change",
    monthlyChange: "Monthly Change",
    allTimeHigh: "All Time High",
    allTimeLow: "All Time Low",

    // Navigation
    dashboard: "Dashboard",
    wallets: "Wallets",
    history: "History",
    alerts: "Alerts",
    settings: "Settings",
  },
}

export function getTranslations(lang: Language) {
  return translations[lang]
}
