/**
 * Wirex API Client for Virtual Cards
 * Provides virtual card creation and management backed by USDC
 */

export interface WirexConfig {
  apiKey: string;
  apiSecret: string;
  environment: 'sandbox' | 'production';
}

export interface VirtualCard {
  id: string;
  userId: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
  isActive: boolean;
  isDisposable: boolean;
  spendingLimit?: number;
  dailySpendingLimit?: number;
  monthlySpendingLimit?: number;
  currentBalance: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

export interface CardTransaction {
  id: string;
  cardId: string;
  amount: number;
  currency: string;
  merchantName: string;
  merchantCategory: string;
  transactionType: 'purchase' | 'refund' | 'authorization' | 'settlement';
  status: 'pending' | 'completed' | 'declined' | 'reversed';
  authorizationCode?: string;
  cashbackAmount?: number;
  createdAt: string;
  settledAt?: string;
}

export interface CardSpending {
  cardId: string;
  dailySpent: number;
  weeklySpent: number;
  monthlySpent: number;
  totalSpent: number;
  transactionCount: number;
  averageTransaction: number;
  topMerchants: Array<{
    name: string;
    amount: number;
    transactionCount: number;
  }>;
}

export interface CardControls {
  cardId: string;
  isActive: boolean;
  allowOnlineTransactions: boolean;
  allowInStoreTransactions: boolean;
  allowATMWithdrawals: boolean;
  allowInternationalTransactions: boolean;
  spendingLimit?: number;
  dailyLimit?: number;
  monthlyLimit?: number;
  allowedMerchantCategories: string[];
  blockedMerchantCategories: string[];
}

export class WirexClient {
  private config: WirexConfig;

  constructor(config: WirexConfig) {
    this.config = config;
  }

  /**
   * Create a new virtual card
   */
  async createVirtualCard(
    userId: string,
    cardholderName: string,
    isDisposable: boolean = false,
    spendingLimit?: number
  ): Promise<VirtualCard> {
    console.log(`[WIREX] Creating virtual card for user: ${userId}`);
    
    // Generate mock card details
    const cardNumber = this.generateCardNumber();
    const expiryDate = this.generateExpiryDate();
    const cvv = this.generateCVV();
    
    // Mock implementation
    return {
      id: `card_${Date.now()}`,
      userId,
      cardNumber,
      expiryDate,
      cvv,
      cardholderName,
      isActive: true,
      isDisposable,
      spendingLimit,
      dailySpendingLimit: 1000,
      monthlySpendingLimit: 10000,
      currentBalance: 0, // Will be funded from USDC balance
      currency: 'USD',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * Get virtual cards for a user
   */
  async getVirtualCards(userId: string): Promise<VirtualCard[]> {
    console.log(`[WIREX] Fetching virtual cards for user: ${userId}`);
    
    // Mock implementation
    return [
      {
        id: 'card_1',
        userId,
        cardNumber: '4532****1234',
        expiryDate: '12/28',
        cvv: '***',
        cardholderName: 'John Doe',
        isActive: true,
        isDisposable: false,
        spendingLimit: 5000,
        dailySpendingLimit: 1000,
        monthlySpendingLimit: 10000,
        currentBalance: 250.75,
        currency: 'USD',
        createdAt: new Date(Date.now() - 604800000).toISOString(), // 1 week ago
        updatedAt: new Date().toISOString(),
      },
      {
        id: 'card_2',
        userId,
        cardNumber: '4532****5678',
        expiryDate: '06/27',
        cvv: '***',
        cardholderName: 'John Doe',
        isActive: true,
        isDisposable: true,
        spendingLimit: 100,
        currentBalance: 0,
        currency: 'USD',
        createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        updatedAt: new Date().toISOString(),
      },
    ];
  }

  /**
   * Fund a virtual card from USDC balance
   */
  async fundCard(cardId: string, amount: number): Promise<boolean> {
    console.log(`[WIREX] Funding card ${cardId} with $${amount}`);
    
    // Mock implementation
    return true;
  }

  /**
   * Get card transaction history
   */
  async getCardTransactions(cardId: string, limit: number = 50): Promise<CardTransaction[]> {
    console.log(`[WIREX] Fetching transactions for card: ${cardId}`);
    
    // Mock implementation
    return [
      {
        id: 'tx_1',
        cardId,
        amount: 15.99,
        currency: 'USD',
        merchantName: 'Netflix',
        merchantCategory: 'Entertainment',
        transactionType: 'purchase',
        status: 'completed',
        authorizationCode: 'AUTH123',
        cashbackAmount: 0.16, // 1% cashback
        createdAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        settledAt: new Date(Date.now() - 3300000).toISOString(),
      },
      {
        id: 'tx_2',
        cardId,
        amount: 89.99,
        currency: 'USD',
        merchantName: 'Amazon',
        merchantCategory: 'E-commerce',
        transactionType: 'purchase',
        status: 'completed',
        authorizationCode: 'AUTH456',
        cashbackAmount: 0.90, // 1% cashback
        createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        settledAt: new Date(Date.now() - 86100000).toISOString(),
      },
      {
        id: 'tx_3',
        cardId,
        amount: 4.99,
        currency: 'USD',
        merchantName: 'Starbucks',
        merchantCategory: 'Food & Beverage',
        transactionType: 'purchase',
        status: 'completed',
        authorizationCode: 'AUTH789',
        cashbackAmount: 0.05, // 1% cashback
        createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        settledAt: new Date(Date.now() - 172500000).toISOString(),
      },
    ];
  }

  /**
   * Get card spending analytics
   */
  async getCardSpending(cardId: string): Promise<CardSpending> {
    console.log(`[WIREX] Fetching spending analytics for card: ${cardId}`);
    
    // Mock implementation
    return {
      cardId,
      dailySpent: 15.99,
      weeklySpent: 110.97,
      monthlySpent: 450.75,
      totalSpent: 1250.50,
      transactionCount: 25,
      averageTransaction: 50.02,
      topMerchants: [
        { name: 'Amazon', amount: 289.97, transactionCount: 5 },
        { name: 'Starbucks', amount: 89.85, transactionCount: 18 },
        { name: 'Netflix', amount: 15.99, transactionCount: 1 },
      ],
    };
  }

  /**
   * Update card controls and limits
   */
  async updateCardControls(cardId: string, controls: Partial<CardControls>): Promise<CardControls> {
    console.log(`[WIREX] Updating controls for card: ${cardId}`);
    
    // Mock implementation
    return {
      cardId,
      isActive: controls.isActive ?? true,
      allowOnlineTransactions: controls.allowOnlineTransactions ?? true,
      allowInStoreTransactions: controls.allowInStoreTransactions ?? true,
      allowATMWithdrawals: controls.allowATMWithdrawals ?? false,
      allowInternationalTransactions: controls.allowInternationalTransactions ?? false,
      spendingLimit: controls.spendingLimit ?? 5000,
      dailyLimit: controls.dailyLimit ?? 1000,
      monthlyLimit: controls.monthlyLimit ?? 10000,
      allowedMerchantCategories: controls.allowedMerchantCategories ?? [],
      blockedMerchantCategories: controls.blockedMerchantCategories ?? [],
    };
  }

  /**
   * Deactivate a virtual card
   */
  async deactivateCard(cardId: string): Promise<boolean> {
    console.log(`[WIREX] Deactivating card: ${cardId}`);
    
    // Mock implementation
    return true;
  }

  /**
   * Add card to Apple Pay or Google Pay
   */
  async addToDigitalWallet(cardId: string, walletType: 'apple_pay' | 'google_pay'): Promise<{
    success: boolean;
    walletId?: string;
  }> {
    console.log(`[WIREX] Adding card ${cardId} to ${walletType}`);
    
    // Mock implementation
    return {
      success: true,
      walletId: `wallet_${walletType}_${Date.now()}`,
    };
  }

  /**
   * Get cashback summary
   */
  async getCashbackSummary(cardId: string): Promise<{
    totalCashback: number;
    monthlyEarned: number;
    pendingCashback: number;
    cashbackRate: number;
  }> {
    console.log(`[WIREX] Fetching cashback summary for card: ${cardId}`);
    
    // Mock implementation
    return {
      totalCashback: 12.51, // Total cashback earned
      monthlyEarned: 4.51, // This month's cashback
      pendingCashback: 1.25, // Pending settlement
      cashbackRate: 0.015, // 1.5% rate
    };
  }

  // Helper methods for generating mock card details
  private generateCardNumber(): string {
    const prefix = '4532'; // Visa prefix
    const suffix = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `${prefix}****${suffix}`;
  }

  private generateExpiryDate(): string {
    const now = new Date();
    const futureYear = now.getFullYear() + 3 + Math.floor(Math.random() * 2); // 3-5 years from now
    const month = Math.floor(Math.random() * 12) + 1;
    return `${month.toString().padStart(2, '0')}/${futureYear.toString().substr(2)}`;
  }

  private generateCVV(): string {
    return '***'; // Never expose real CVV in logs
  }
}
