import { TradingBot, LiveAccount, PricingPackage, ClientTestimonial, SignalData } from '@/types';

export const TRADING_BOTS: TradingBot[] = [
  {
    id: '1',
    name: 'ATM HEDGE BASE',
    strategyType: 'Hedge-Based',
    description:
      'A hedge-based automated trading strategy designed for traders seeking controlled risk exposure and steady performance.',
    minimumCapital: 500,
    riskLevel: 'Low',
    pairsSupported: ['XAUUSD'],
  },
  {
    id: '2',
    name: 'TRAVIDO EA',
    strategyType: 'Trend-Following',
    description:
      'A trend-following and recovery-based algorithm designed to capture market opportunities while managing drawdowns effectively.',
    minimumCapital: 1000,
    riskLevel: 'Medium',
    pairsSupported: ['EURUSD', 'XAUUSD'],
  },
  {
    id: '3',
    name: 'USD BOT',
    strategyType: 'Momentum',
    description:
      'A currency-focused automated trading system optimized for market momentum and structured risk management.',
    minimumCapital: 750,
    riskLevel: 'Medium',
    pairsSupported: ['EURUSD', 'GBPUSD', 'USDJPY'],
  },
  {
    id: '4',
    name: 'PRO GRID MASTER V4',
    strategyType: 'Grid & Basket',
    description:
      'Advanced grid and basket management strategy designed for experienced traders seeking automated market participation.',
    minimumCapital: 2000,
    riskLevel: 'High',
    pairsSupported: ['BTC', 'XAUUSD', 'EURUSD'],
  },
];

export const LIVE_ACCOUNTS: LiveAccount[] = [
  {
    id: '1',
    botName: 'ATM HEDGE BASE',
    accountId: 'AV-2024-001',
    server: 'MetaTrader 5',
    broker: 'Premium Broker',
    status: 'Active',
    equity: 5240,
    balance: 5000,
    profit: 240,
    pnlPercent: 4.8,
    trades: 12,
    winRate: 75,
  },
  {
    id: '2',
    botName: 'TRAVIDO EA',
    accountId: 'AV-2024-002',
    server: 'MetaTrader 5',
    broker: 'Elite Trading',
    status: 'Active',
    equity: 11850,
    balance: 10000,
    profit: 1850,
    pnlPercent: 18.5,
    trades: 28,
    winRate: 68,
  },
  {
    id: '3',
    botName: 'USD BOT',
    accountId: 'AV-2024-003',
    server: 'MetaTrader 4',
    broker: 'Capital Trading',
    status: 'Active',
    equity: 8320,
    balance: 7500,
    profit: 820,
    pnlPercent: 10.93,
    trades: 18,
    winRate: 72,
  },
  {
    id: '4',
    botName: 'PRO GRID MASTER V4',
    accountId: 'AV-2024-004',
    server: 'MetaTrader 5',
    broker: 'Professional Trading Co',
    status: 'Active',
    equity: 24600,
    balance: 20000,
    profit: 4600,
    pnlPercent: 23,
    trades: 45,
    winRate: 71,
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: '1',
    name: 'STARTER',
    price: 149,
    duration: '3 Months',
    licenseKeys: 1,
    pairs: ['XAUUSD'],
    features: ['1 License Key', '3 Month License', 'XAUUSD Pairs', 'Email Support'],
  },
  {
    id: '2',
    name: 'PROFESSIONAL',
    price: 299,
    duration: '1 Year',
    licenseKeys: 3,
    pairs: ['XAUUSD'],
    features: ['3 License Keys', '1 Year License', 'XAUUSD Pairs', 'Priority Support', 'Monthly Updates'],
  },
  {
    id: '3',
    name: 'ADVANCED',
    price: 499,
    duration: '1 Year',
    licenseKeys: 5,
    pairs: ['XAUUSD', 'BTC'],
    features: ['5 License Keys', '1 Year License', 'XAUUSD + BTC', 'Premium Support', 'Performance Analytics'],
  },
  {
    id: '4',
    name: 'ELITE',
    price: 799,
    duration: 'Lifetime',
    licenseKeys: 10,
    pairs: ['XAUUSD', 'BTC'],
    features: ['10 License Keys', 'Lifetime License', 'All Pairs', '24/7 Support', 'Free Updates & Upgrades'],
  },
];

export const TESTIMONIALS: ClientTestimonial[] = [
  {
    id: '1',
    name: 'John Smith',
    country: 'United States',
    rating: 5,
    review: 'Algovortex has completely transformed my trading. The automation is seamless and the results are consistent.',
    profitChange: '+45%',
  },
  {
    id: '2',
    name: 'Maria Garcia',
    country: 'Spain',
    rating: 5,
    review: 'Best investment I made. The support team is incredibly responsive and helpful.',
    profitChange: '+38%',
  },
  {
    id: '3',
    name: 'Ahmed Hassan',
    country: 'UAE',
    rating: 5,
    review: 'The risk management tools are outstanding. I finally feel secure with my automated trading.',
    profitChange: '+52%',
  },
  {
    id: '4',
    name: 'Lisa Chen',
    country: 'Singapore',
    rating: 5,
    review: 'Transparent, professional, and reliable. This is exactly what traders need.',
    profitChange: '+41%',
  },
];

export const SIGNALS_DATA: SignalData[] = [
  {
    id: '1',
    timestamp: '2024-06-12 14:30',
    pair: 'XAUUSD',
    direction: 'Buy',
    entryPrice: 2350.50,
    targetPrice: 2365.00,
    stopLoss: 2340.00,
    riskReward: 1.4,
    description: 'Gold showing bullish momentum at support level',
  },
  {
    id: '2',
    timestamp: '2024-06-12 13:15',
    pair: 'EURUSD',
    direction: 'Sell',
    entryPrice: 1.0850,
    targetPrice: 1.0820,
    stopLoss: 1.0870,
    riskReward: 1.5,
    description: 'EUR weakness expected, bearish divergence on 4H',
  },
  {
    id: '3',
    timestamp: '2024-06-12 11:45',
    pair: 'BTC',
    direction: 'Buy',
    entryPrice: 62500,
    targetPrice: 64200,
    stopLoss: 61800,
    riskReward: 1.7,
    description: 'Bitcoin breakout from consolidation zone',
  },
];

export const FEATURES = [
  {
    icon: '⚡',
    title: '5+ Years Experience',
    description: 'Proven track record in algorithmic trading',
  },
  {
    icon: '👥',
    title: '100+ Active Clients',
    description: 'Trusted by traders worldwide',
  },
  {
    icon: '📊',
    title: 'Real-Time Performance Tracking',
    description: 'Live transparency in your accounts',
  },
  {
    icon: '✅',
    title: 'Verified Trading Results',
    description: 'All results independently verified',
  },
  {
    icon: '🛡️',
    title: 'Risk Management Focused',
    description: 'Capital protection is priority',
  },
  {
    icon: '🤖',
    title: 'Automated Execution',
    description: '24/5 flawless bot operation',
  },
  {
    icon: '📈',
    title: 'Transparent Analytics',
    description: 'Complete performance insight',
  },
  {
    icon: '🔄',
    title: 'Continuous Development',
    description: 'Always improving strategies',
  },
  {
    icon: '📢',
    title: 'Free Trading Signals',
    description: 'Daily market opportunities',
  },
  {
    icon: '🎯',
    title: 'Dedicated Support Team',
    description: 'Expert assistance always available',
  },
];

export const SERVICES = [
  {
    icon: '🤖',
    title: 'Automated Trading Bots',
    description: 'Advanced Expert Advisors designed for consistent execution.',
  },
  {
    icon: '👁️',
    title: 'Live Performance Tracking',
    description: 'Monitor real account results with complete transparency.',
  },
  {
    icon: '📊',
    title: 'Backtesting Reports',
    description: 'Review historical strategy performance with detailed analysis.',
  },
  {
    icon: '📈',
    title: 'Trading Signals',
    description: 'Receive market insights and trade opportunities daily.',
  },
  {
    icon: '👨‍💼',
    title: 'Client Support',
    description: 'Dedicated assistance from setup to deployment and beyond.',
  },
  {
    icon: '🛡️',
    title: 'Risk Management',
    description: 'Professional capital protection techniques and strategies.',
  },
];
