/**
 * Transak API Client for Crypto On-Ramp
 * Enables users to convert fiat to USDC on Polygon
 */

export interface TransakConfig {
  apiKey: string;
  secret: string;
  environment: 'STAGING' | 'PRODUCTION';
}

export interface OnRampOrder {
  id: string;
  userId: string;
  fiatAmount: number;
  fiatCurrency: string;
  cryptoAmount: number;
  cryptoCurrency: string;
  network: string;
  walletAddress: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
  transactionHash?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SupportedCurrency {
  symbol: string;
  name: string;
  isAllowed: boolean;
  network: string;
  minAmount: number;
  maxAmount: number;
}

export interface OnRampQuote {
  fiatAmount: number;
  cryptoAmount: number;
  fees: {
    networkFee: number;
    partnerFee: number;
    transakFee: number;
    totalFee: number;
  };
  exchangeRate: number;
  validUntil: string;
}

export class TransakClient {
  private config: TransakConfig;

  constructor(config: TransakConfig) {
    this.config = config;
  }

  /**
   * Get supported cryptocurrencies and networks
   */
  async getSupportedCurrencies(): Promise<SupportedCurrency[]> {
    console.log(`[TRANSAK] Fetching supported currencies`);
    
    // Mock implementation
    return [
      {
        symbol: 'USDC',
        name: 'USD Coin',
        isAllowed: true,
        network: 'polygon',
        minAmount: 30,
        maxAmount: 50000,
      },
      {
        symbol: 'USDT',
        name: 'Tether USD',
        isAllowed: true,
        network: 'polygon',
        minAmount: 30,
        maxAmount: 50000,
      },
      {
        symbol: 'MATIC',
        name: 'Polygon',
        isAllowed: true,
        network: 'polygon',
        minAmount: 30,
        maxAmount: 50000,
      },
    ];
  }

  /**
   * Get a quote for fiat to crypto conversion
   */
  async getQuote(
    fiatAmount: number,
    fiatCurrency: string = 'USD',
    cryptoCurrency: string = 'USDC',
    network: string = 'polygon'
  ): Promise<OnRampQuote> {
    console.log(`[TRANSAK] Getting quote: ${fiatAmount} ${fiatCurrency} -> ${cryptoCurrency} on ${network}`);
    
    // Mock implementation with realistic fees
    const networkFee = 2.50; // Gas fee on Polygon
    const partnerFee = fiatAmount * 0.005; // 0.5% partner fee
    const transakFee = fiatAmount * 0.0099; // 0.99% Transak fee
    const totalFee = networkFee + partnerFee + transakFee;
    const cryptoAmount = (fiatAmount - totalFee) * 0.9995; // Small spread
    
    return {
      fiatAmount,
      cryptoAmount,
      fees: {
        networkFee,
        partnerFee,
        transakFee,
        totalFee,
      },
      exchangeRate: cryptoAmount / fiatAmount,
      validUntil: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 minutes
    };
  }

  /**
   * Create an on-ramp order
   */
  async createOrder(
    userId: string,
    fiatAmount: number,
    walletAddress: string,
    fiatCurrency: string = 'USD',
    cryptoCurrency: string = 'USDC',
    network: string = 'polygon'
  ): Promise<OnRampOrder> {
    console.log(`[TRANSAK] Creating order: ${fiatAmount} ${fiatCurrency} -> ${cryptoCurrency} for user ${userId}`);
    
    const quote = await this.getQuote(fiatAmount, fiatCurrency, cryptoCurrency, network);
    
    // Mock implementation
    return {
      id: `txk_${Date.now()}`,
      userId,
      fiatAmount,
      fiatCurrency,
      cryptoAmount: quote.cryptoAmount,
      cryptoCurrency,
      network,
      walletAddress,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * Get order status
   */
  async getOrderStatus(orderId: string): Promise<OnRampOrder> {
    console.log(`[TRANSAK] Checking order status: ${orderId}`);
    
    // Mock implementation - simulate progression through states
    const now = Date.now();
    const orderAge = now % 300000; // Cycle every 5 minutes for demo
    
    let status: OnRampOrder['status'] = 'pending';
    let transactionHash: string | undefined;
    
    if (orderAge > 60000) status = 'processing';
    if (orderAge > 180000) {
      status = 'completed';
      transactionHash = `0x${Math.random().toString(16).substr(2, 64)}`;
    }
    
    return {
      id: orderId,
      userId: 'user_1',
      fiatAmount: 500.00,
      fiatCurrency: 'USD',
      cryptoAmount: 495.25,
      cryptoCurrency: 'USDC',
      network: 'polygon',
      walletAddress: '0x742d35Cc6634C0532925a3b8D3Ac92f73de7C9CB',
      status,
      transactionHash,
      createdAt: new Date(now - orderAge).toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * Get user's order history
   */
  async getOrderHistory(userId: string, limit: number = 50): Promise<OnRampOrder[]> {
    console.log(`[TRANSAK] Fetching order history for user: ${userId}`);
    
    // Mock implementation
    return [
      {
        id: 'txk_1',
        userId,
        fiatAmount: 500.00,
        fiatCurrency: 'USD',
        cryptoAmount: 495.25,
        cryptoCurrency: 'USDC',
        network: 'polygon',
        walletAddress: '0x742d35Cc6634C0532925a3b8D3Ac92f73de7C9CB',
        status: 'completed',
        transactionHash: '0xabc123...',
        createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        updatedAt: new Date(Date.now() - 86100000).toISOString(),
      },
      {
        id: 'txk_2',
        userId,
        fiatAmount: 1000.00,
        fiatCurrency: 'USD',
        cryptoAmount: 990.50,
        cryptoCurrency: 'USDC',
        network: 'polygon',
        walletAddress: '0x742d35Cc6634C0532925a3b8D3Ac92f73de7C9CB',
        status: 'completed',
        transactionHash: '0xdef456...',
        createdAt: new Date(Date.now() - 604800000).toISOString(), // 1 week ago
        updatedAt: new Date(Date.now() - 604500000).toISOString(),
      },
    ];
  }

  /**
   * Cancel an order (if still pending)
   */
  async cancelOrder(orderId: string): Promise<boolean> {
    console.log(`[TRANSAK] Cancelling order: ${orderId}`);
    
    // Mock implementation
    return true;
  }

  /**
   * Get supported payment methods
   */
  async getPaymentMethods(countryCode: string = 'US'): Promise<string[]> {
    console.log(`[TRANSAK] Fetching payment methods for: ${countryCode}`);
    
    // Mock implementation
    return [
      'credit_debit_card',
      'bank_transfer',
      'sepa_instant',
      'apple_pay',
      'google_pay',
    ];
  }
}
