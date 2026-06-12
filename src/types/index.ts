// Trading Bot Types
export interface TradingBot {
  id: string;
  name: string;
  strategyType: string;
  description: string;
  minimumCapital: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  pairsSupported: string[];
  icon?: string;
}

export interface LiveAccount {
  id: string;
  botName: string;
  accountId: string;
  server: string;
  broker: string;
  status: 'Active' | 'Inactive' | 'Paused';
  equity: number;
  balance: number;
  profit: number;
  pnlPercent: number;
  trades: number;
  winRate: number;
}

export interface BotPerformance {
  botId: string;
  todayPnl: number;
  weeklyPnl: number;
  monthlyPnl: number;
  netProfit: number;
  winRate: number;
  averageDrawdown: number;
  maxDrawdown: number;
  profitFactor: number;
  riskScore: number;
  equityData: ChartDataPoint[];
  tradeHistory: Trade[];
}

export interface ChartDataPoint {
  date: string;
  value: number;
}

export interface Trade {
  id: string;
  pair: string;
  entryTime: string;
  exitTime?: string;
  entryPrice: number;
  exitPrice?: number;
  type: 'Buy' | 'Sell';
  status: 'Open' | 'Closed' | 'Pending';
  profit?: number;
  profitPercent?: number;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: number;
  duration: string;
  licenseKeys: number;
  pairs: string[];
  features: string[];
}

export interface SignalData {
  id: string;
  timestamp: string;
  pair: string;
  direction: 'Buy' | 'Sell';
  entryPrice: number;
  targetPrice: number;
  stopLoss: number;
  riskReward: number;
  description: string;
}

export interface ClientTestimonial {
  id: string;
  name: string;
  country: string;
  image?: string;
  rating: number;
  review: string;
  profitChange?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
