// Shared configuration constants for Quantafin

export const APP_CONFIG = {
  APP_NAME: 'Quantafin',
  VERSION: '0.1.0',
  API_VERSION: 'v1',
} as const;

export const BLOCKCHAIN_CONFIG = {
  NETWORK: 'polygon',
  CHAIN_ID: 137, // Polygon Mainnet
  TESTNET_CHAIN_ID: 80001, // Polygon Mumbai Testnet
  USDC_CONTRACT: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174', // USDC on Polygon
} as const;

export const API_ENDPOINTS = {
  GRAPHQL: '/api/graphql',
  AUTH: '/api/auth',
  WEBHOOKS: '/api/webhooks',
} as const;

export const TRADING_CONFIG = {
  MAX_SPREAD_PERCENT: 1,
  DEFAULT_PORTFOLIO_SIZE: 10,
  MIN_TRADE_AMOUNT: 1, // USD
} as const;

export const SUBSCRIPTION_CONFIG = {
  MONTHLY_FEE: 15, // USD
  CRYPTO_SPREAD_PERCENT: 1,
  YIELD_APY_MIN: 2,
  YIELD_APY_MAX: 4,
  CASHBACK_PERCENT: 1.5,
} as const;

export type AppConfig = typeof APP_CONFIG;
export type BlockchainConfig = typeof BLOCKCHAIN_CONFIG;
export type ApiEndpoints = typeof API_ENDPOINTS;
export type TradingConfig = typeof TRADING_CONFIG;
export type SubscriptionConfig = typeof SUBSCRIPTION_CONFIG;
