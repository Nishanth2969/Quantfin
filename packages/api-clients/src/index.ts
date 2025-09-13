/**
 * Quantafin API Clients
 * Unified package for all third-party service integrations
 */

// Import all types and classes
import { PlaidClient, PlaidConfig } from './plaid';
import { AlpacaClient, AlpacaConfig } from './alpaca';
import { TransakClient, TransakConfig } from './transak';
import { CoinbaseClient, CoinbaseConfig } from './coinbase';
import { WirexClient, WirexConfig } from './wirex';

// Export all API clients
export * from './plaid';
export * from './alpaca';
export * from './transak';
export * from './coinbase';
export * from './wirex';

// Centralized configuration interface
export interface QuantafinAPIConfig {
  plaid: PlaidConfig;
  alpaca: AlpacaConfig;
  transak: TransakConfig;
  coinbase: CoinbaseConfig;
  wirex: WirexConfig;
}

// Utility function to initialize all clients
export function createAPIClients(config: QuantafinAPIConfig) {
  return {
    plaid: new PlaidClient(config.plaid),
    alpaca: new AlpacaClient(config.alpaca),
    transak: new TransakClient(config.transak),
    coinbase: new CoinbaseClient(config.coinbase),
    wirex: new WirexClient(config.wirex),
  };
}
