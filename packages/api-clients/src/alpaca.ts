/**
 * Alpaca API Client for Stock Trading
 * Provides commission-free stock trading with real-time execution
 */

export interface AlpacaConfig {
  apiKey: string;
  secretKey: string;
  baseUrl: string; // paper-api.alpaca.markets for testing
}

export interface StockQuote {
  symbol: string;
  price: number;
  bidPrice: number;
  askPrice: number;
  volume: number;
  timestamp: string;
}

export interface StockOrder {
  id: string;
  symbol: string;
  quantity: number;
  side: 'buy' | 'sell';
  type: 'market' | 'limit' | 'stop';
  status: 'pending' | 'filled' | 'cancelled' | 'rejected';
  filledPrice?: number;
  filledQuantity?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Portfolio {
  cash: number;
  portfolioValue: number;
  dayChange: number;
  dayChangePercent: number;
  positions: Position[];
}

export interface Position {
  symbol: string;
  quantity: number;
  averagePrice: number;
  currentPrice: number;
  marketValue: number;
  unrealizedPL: number;
  unrealizedPLPercent: number;
}

export class AlpacaClient {
  private config: AlpacaConfig;

  constructor(config: AlpacaConfig) {
    this.config = config;
  }

  /**
   * Get real-time stock quote
   */
  async getStockQuote(symbol: string): Promise<StockQuote> {
    console.log(`[ALPACA] Fetching quote for: ${symbol}`);
    
    // Mock implementation with realistic data
    const mockPrice = 250 + Math.random() * 100; // Random price between $250-350
    
    return {
      symbol: symbol.toUpperCase(),
      price: mockPrice,
      bidPrice: mockPrice - 0.01,
      askPrice: mockPrice + 0.01,
      volume: Math.floor(Math.random() * 10000000), // Random volume
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Execute stock buy order
   */
  async buyStock(symbol: string, quantity: number, orderType: 'market' | 'limit' = 'market'): Promise<StockOrder> {
    console.log(`[ALPACA] Executing buy order: ${quantity} shares of ${symbol}`);
    
    // Mock implementation
    return {
      id: `order_${Date.now()}`,
      symbol: symbol.toUpperCase(),
      quantity,
      side: 'buy',
      type: orderType,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * Execute stock sell order
   */
  async sellStock(symbol: string, quantity: number, orderType: 'market' | 'limit' = 'market'): Promise<StockOrder> {
    console.log(`[ALPACA] Executing sell order: ${quantity} shares of ${symbol}`);
    
    // Mock implementation
    return {
      id: `order_${Date.now()}`,
      symbol: symbol.toUpperCase(),
      quantity,
      side: 'sell',
      type: orderType,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * Get order status
   */
  async getOrderStatus(orderId: string): Promise<StockOrder> {
    console.log(`[ALPACA] Checking order status: ${orderId}`);
    
    // Mock implementation - simulate filled order
    return {
      id: orderId,
      symbol: 'TSLA',
      quantity: 10,
      side: 'buy',
      type: 'market',
      status: 'filled',
      filledPrice: 255.75,
      filledQuantity: 10,
      createdAt: new Date(Date.now() - 5000).toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * Get current portfolio
   */
  async getPortfolio(): Promise<Portfolio> {
    console.log(`[ALPACA] Fetching portfolio data`);
    
    // Mock implementation
    return {
      cash: 2500.00,
      portfolioValue: 7500.00,
      dayChange: 150.50,
      dayChangePercent: 2.05,
      positions: [
        {
          symbol: 'TSLA',
          quantity: 10,
          averagePrice: 245.00,
          currentPrice: 255.75,
          marketValue: 2557.50,
          unrealizedPL: 107.50,
          unrealizedPLPercent: 4.39,
        },
        {
          symbol: 'AAPL',
          quantity: 15,
          averagePrice: 175.00,
          currentPrice: 182.50,
          marketValue: 2737.50,
          unrealizedPL: 112.50,
          unrealizedPLPercent: 4.29,
        },
      ],
    };
  }

  /**
   * Get historical stock data
   */
  async getHistoricalData(
    symbol: string,
    timeframe: '1min' | '1hour' | '1day',
    start: string,
    end: string
  ): Promise<any[]> {
    console.log(`[ALPACA] Fetching historical data for ${symbol}: ${timeframe} from ${start} to ${end}`);
    
    // Mock implementation
    const mockData = [];
    const startDate = new Date(start);
    const endDate = new Date(end);
    const daysDiff = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    
    for (let i = 0; i < Math.min(daysDiff, 100); i++) {
      const basePrice = 250 + Math.random() * 50;
      mockData.push({
        timestamp: new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000).toISOString(),
        open: basePrice,
        high: basePrice + Math.random() * 10,
        low: basePrice - Math.random() * 10,
        close: basePrice + (Math.random() - 0.5) * 20,
        volume: Math.floor(Math.random() * 1000000),
      });
    }
    
    return mockData;
  }

  /**
   * Cancel an order
   */
  async cancelOrder(orderId: string): Promise<boolean> {
    console.log(`[ALPACA] Cancelling order: ${orderId}`);
    
    // Mock implementation
    return true;
  }
}
