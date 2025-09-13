import { ApolloServer } from 'apollo-server-micro'
import { gql } from 'apollo-server-micro'
import type { NextApiRequest, NextApiResponse } from 'next'
import { getSession } from 'next-auth/react'

// GraphQL resolver types
interface GraphQLContext {
  req: NextApiRequest;
}

interface GraphQLResolverArgs {
  [key: string]: unknown;
}

interface BuyStockArgs {
  ticker: string;
  shares: number;
}

interface SendMoneyArgs {
  toUserId: string;
  amount: number;
  description?: string;
}

interface StockQuoteArgs {
  ticker: string;
}

interface AskAIArgs {
  question: string;
}

// GraphQL Type Definitions
const typeDefs = gql`
  # User Management
  type User {
    id: ID!
    email: String!
    name: String
    createdAt: String!
    updatedAt: String!
    accounts: [Account!]!
    stockPortfolio: StockPortfolio
  }

  # Crypto-backed Checking Account
  type Account {
    id: ID!
    userId: ID!
    balanceUSDC: Float!
    balanceUSD: Float!
    yieldAPY: Float!
    createdAt: String!
    updatedAt: String!
    transactions: [Transaction!]!
  }

  # Transaction Management
  type Transaction {
    id: ID!
    fromAccountId: ID
    toAccountId: ID
    amount: Float!
    type: TransactionType!
    status: TransactionStatus!
    description: String
    createdAt: String!
    updatedAt: String!
  }

  enum TransactionType {
    DEPOSIT
    WITHDRAWAL
    P2P_SEND
    P2P_RECEIVE
    BILL_PAYMENT
    YIELD_EARNED
    CRYPTO_TRADE
    STOCK_TRADE
  }

  enum TransactionStatus {
    PENDING
    CONFIRMED
    FAILED
    CANCELLED
  }

  # Stock Trading
  type StockPortfolio {
    id: ID!
    userId: ID!
    totalValue: Float!
    dayChange: Float!
    dayChangePercent: Float!
    holdings: [StockHolding!]!
    createdAt: String!
    updatedAt: String!
  }

  type StockHolding {
    id: ID!
    ticker: String!
    shares: Float!
    averageCost: Float!
    currentPrice: Float!
    marketValue: Float!
    dayChange: Float!
    dayChangePercent: Float!
    createdAt: String!
    updatedAt: String!
  }

  # Crypto & NFT
  type CryptoWallet {
    id: ID!
    userId: ID!
    address: String!
    balance: Float!
    tokens: [CryptoToken!]!
    nfts: [NFT!]!
  }

  type CryptoToken {
    id: ID!
    symbol: String!
    name: String!
    balance: Float!
    priceUSD: Float!
    valueUSD: Float!
  }

  type NFT {
    id: ID!
    contractAddress: String!
    tokenId: String!
    name: String!
    description: String
    imageUrl: String
    floorPrice: Float
  }

  # Virtual Cards
  type VirtualCard {
    id: ID!
    userId: ID!
    cardNumber: String!
    expiryDate: String!
    cvv: String!
    isActive: Boolean!
    isDisposable: Boolean!
    spendingLimit: Float
    createdAt: String!
  }

  # AI Insights
  type AIInsight {
    id: ID!
    userId: ID!
    type: InsightType!
    title: String!
    description: String!
    confidence: Float!
    actionable: Boolean!
    createdAt: String!
  }

  enum InsightType {
    TRADING_OPPORTUNITY
    MARKET_ANALYSIS
    RISK_ASSESSMENT
    EDUCATIONAL_TIP
    PORTFOLIO_OPTIMIZATION
  }

  # Queries
  type Query {
    # User
    me: User

    # Account
    getAccount(id: ID!): Account
    getAccountBalance: Float!

    # Transactions
    getTransactions(limit: Int, offset: Int): [Transaction!]!
    getTransaction(id: ID!): Transaction

    # Stock Portfolio
    getStockPortfolio: StockPortfolio
    getStockQuote(ticker: String!): StockQuote
    getMarketData: MarketData

    # Crypto
    getCryptoWallet: CryptoWallet
    getCryptoPrice(symbol: String!): Float!

    # Virtual Cards
    getVirtualCards: [VirtualCard!]!

    # AI Insights
    getInsights(limit: Int): [AIInsight!]!
    askAI(question: String!): String!
  }

  # Additional types for stock data
  type StockQuote {
    ticker: String!
    price: Float!
    dayChange: Float!
    dayChangePercent: Float!
    volume: Int!
    marketCap: Float
    timestamp: String!
  }

  type MarketData {
    sp500Change: Float!
    nasdaqChange: Float!
    dowChange: Float!
    vixLevel: Float!
    fearGreedIndex: Int!
  }

  # Mutations
  type Mutation {
    # Account Management
    createAccount: Account!
    depositFunds(amount: Float!): Transaction!
    withdrawFunds(amount: Float!, bankAccount: String!): Transaction!

    # P2P & Payments
    sendMoney(toUserId: ID!, amount: Float!, description: String): Transaction!
    payBill(payeeId: String!, amount: Float!, description: String): Transaction!

    # Stock Trading
    buyStock(ticker: String!, shares: Float!): Transaction!
    sellStock(ticker: String!, shares: Float!): Transaction!

    # Crypto Trading
    buyCrypto(symbol: String!, amountUSD: Float!): Transaction!
    sellCrypto(symbol: String!, amount: Float!): Transaction!

    # Virtual Cards
    createVirtualCard(isDisposable: Boolean, spendingLimit: Float): VirtualCard!
    deactivateVirtualCard(cardId: ID!): Boolean!

    # Account Actions
    updateProfile(name: String, email: String): User!
  }
`

// Mock resolvers for development
const resolvers = {
  Query: {
    me: async (_: unknown, __: GraphQLResolverArgs, context: GraphQLContext) => {
      const session = await getSession(context)
      if (!session?.user) return null
      
      return {
        id: '1',
        email: session.user.email,
        name: session.user.name,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        accounts: [],
        stockPortfolio: null,
      }
    },

    getAccountBalance: async () => {
      return 1250.75 // Mock balance
    },

    getTransactions: async () => {
      return [
        {
          id: '1',
          amount: 500.00,
          type: 'DEPOSIT',
          status: 'CONFIRMED',
          description: 'Bank transfer from Chase ****1234',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ]
    },

    getStockPortfolio: async () => {
      return {
        id: '1',
        userId: '1',
        totalValue: 5000.00,
        dayChange: 125.50,
        dayChangePercent: 2.58,
        holdings: [
          {
            id: '1',
            ticker: 'TSLA',
            shares: 10,
            averageCost: 245.00,
            currentPrice: 255.00,
            marketValue: 2550.00,
            dayChange: 10.00,
            dayChangePercent: 4.08,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    },

    getStockQuote: async (_: unknown, { ticker }: StockQuoteArgs) => {
      return {
        ticker,
        price: 255.00,
        dayChange: 10.00,
        dayChangePercent: 4.08,
        volume: 25000000,
        marketCap: 800000000000,
        timestamp: new Date().toISOString(),
      }
    },

    getCryptoWallet: async () => {
      return {
        id: '1',
        userId: '1',
        address: '0x742d35Cc6634C0532925a3b8D3Ac92f73de7C9CB',
        balance: 1250.75,
        tokens: [
          {
            id: '1',
            symbol: 'USDC',
            name: 'USD Coin',
            balance: 1250.75,
            priceUSD: 1.00,
            valueUSD: 1250.75,
          }
        ],
        nfts: [],
      }
    },

    getInsights: async () => {
      return [
        {
          id: '1',
          userId: '1',
          type: 'TRADING_OPPORTUNITY',
          title: 'TSLA showing bullish momentum',
          description: 'Technical indicators suggest potential upward movement in Tesla stock.',
          confidence: 0.75,
          actionable: true,
          createdAt: new Date().toISOString(),
        }
      ]
    },

    askAI: async (_: unknown, { question }: AskAIArgs) => {
      return `AI Response to: "${question}". This is a placeholder response from the AI system. In production, this would be handled by the fine-tuned LLM.`
    },
  },

  Mutation: {
    buyStock: async (_: unknown, { ticker, shares }: BuyStockArgs) => {
      console.log(`Mock: Buying ${shares} shares of ${ticker}`)
      return {
        id: Date.now().toString(),
        amount: shares * 255.00, // Mock price
        type: 'STOCK_TRADE',
        status: 'PENDING',
        description: `Buy ${shares} shares of ${ticker}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    },

    sendMoney: async (_: unknown, { toUserId, amount, description }: SendMoneyArgs) => {
      console.log(`Mock: Sending $${amount} to user ${toUserId}`)
      return {
        id: Date.now().toString(),
        toAccountId: toUserId,
        amount,
        type: 'P2P_SEND',
        status: 'PENDING',
        description: description || 'P2P Transfer',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    },

    createVirtualCard: async () => {
      return {
        id: Date.now().toString(),
        userId: '1',
        cardNumber: '4532****1234',
        expiryDate: '12/28',
        cvv: '***',
        isActive: true,
        isDisposable: false,
        spendingLimit: 1000,
        createdAt: new Date().toISOString(),
      }
    },
  },
}

// Create Apollo Server
const apolloServer = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }: { req: NextApiRequest }) => {
    return { req }
  },
  introspection: true,
})

const startServer = apolloServer.start()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await startServer
  await apolloServer.createHandler({ path: '/api/graphql' })(req, res)
}

export const config = {
  api: {
    bodyParser: false,
  },
}
