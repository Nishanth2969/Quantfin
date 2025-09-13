# Quantafin API Clients

This package provides TypeScript clients for all third-party APIs used in the Quantafin fintech platform.

## Available Clients

### 🏦 Plaid Client (`PlaidClient`)
Bank account linking and ACH transfers
- Link bank accounts via Plaid Link
- Initiate deposits and withdrawals
- Real-time transfer status

### 📈 Alpaca Client (`AlpacaClient`)
Stock trading and portfolio management
- Commission-free stock trading
- Real-time quotes and historical data
- Portfolio management and analytics

### 💱 Transak Client (`TransakClient`)
Crypto on-ramp services
- Fiat to USDC conversion
- Support for multiple payment methods
- Real-time exchange rates and quotes

### 🔐 Coinbase Client (`CoinbaseClient`)
Crypto custody and NFT management
- Secure crypto asset storage
- NFT portfolio management
- Crypto trading on DEX

### 💳 Wirex Client (`WirexClient`)
Virtual card services
- USDC-backed virtual cards
- Apple Pay / Google Pay integration
- Real-time spending analytics
- 1-2% cashback rewards

## Installation

```bash
npm install @repo/api-clients
```

## Usage

### Initialize All Clients

```typescript
import { createAPIClients, QuantafinAPIConfig } from '@repo/api-clients';

const config: QuantafinAPIConfig = {
  plaid: {
    clientId: process.env.PLAID_CLIENT_ID!,
    secret: process.env.PLAID_SECRET!,
    environment: 'sandbox',
  },
  alpaca: {
    apiKey: process.env.ALPACA_API_KEY!,
    secretKey: process.env.ALPACA_SECRET_KEY!,
    baseUrl: 'https://paper-api.alpaca.markets',
  },
  // ... other configs
};

const clients = createAPIClients(config);
```

### Individual Client Usage

```typescript
import { PlaidClient, AlpacaClient } from '@repo/api-clients';

// Bank linking
const plaid = new PlaidClient({
  clientId: process.env.PLAID_CLIENT_ID!,
  secret: process.env.PLAID_SECRET!,
  environment: 'sandbox',
});

const linkToken = await plaid.createLinkToken('user_123');
const accounts = await plaid.getBankAccounts(accessToken);

// Stock trading
const alpaca = new AlpacaClient({
  apiKey: process.env.ALPACA_API_KEY!,
  secretKey: process.env.ALPACA_SECRET_KEY!,
  baseUrl: 'https://paper-api.alpaca.markets',
});

const quote = await alpaca.getStockQuote('TSLA');
const order = await alpaca.buyStock('TSLA', 10);
```

## Environment Variables

Add these environment variables to your `.env` file:

```bash
# Plaid
PLAID_CLIENT_ID=your-plaid-client-id
PLAID_SECRET=your-plaid-secret
PLAID_ENV=sandbox

# Alpaca
ALPACA_API_KEY=your-alpaca-api-key
ALPACA_SECRET_KEY=your-alpaca-secret-key
ALPACA_BASE_URL=https://paper-api.alpaca.markets

# Transak
TRANSAK_API_KEY=your-transak-api-key
TRANSAK_SECRET=your-transak-secret
TRANSAK_ENV=STAGING

# Coinbase Custody
COINBASE_API_KEY=your-coinbase-api-key
COINBASE_API_SECRET=your-coinbase-api-secret
COINBASE_PASSPHRASE=your-coinbase-passphrase
COINBASE_SANDBOX=true

# Wirex
WIREX_API_KEY=your-wirex-api-key
WIREX_API_SECRET=your-wirex-api-secret
WIREX_ENV=sandbox
```

## Development Status

🚧 **Currently in mock implementation phase**

All clients currently return mock data for development purposes. Real API integrations will be implemented in Week 2-4 of the development cycle.

## Features by Client

| Feature | Plaid | Alpaca | Transak | Coinbase | Wirex |
|---------|-------|---------|---------|----------|-------|
| Account Linking | ✅ | - | - | - | - |
| Real-time Data | - | ✅ | ✅ | ✅ | ✅ |
| Trading | - | ✅ | ✅ | ✅ | - |
| Custody | - | - | - | ✅ | - |
| Payments | ✅ | - | - | - | ✅ |
| Analytics | - | ✅ | - | - | ✅ |

## Testing

```bash
npm run test
npm run test:watch
```

## Building

```bash
npm run build
npm run dev  # Watch mode
```

## Contributing

1. Add new methods to existing clients
2. Implement real API calls replacing mock data
3. Add comprehensive error handling
4. Write unit tests for all methods
5. Update documentation
