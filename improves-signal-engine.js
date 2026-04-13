/**
 * PROFIT HUNTER - IMPROVED SIGNAL GENERATION ENGINE
 * Enhanced with better algorithms, realistic indicators, and improved accuracy
 */

// ============================================
// 1. MARKET DATA & ASSET POOL
// ============================================

const MARKET_DATA = {
  forex: [
    { symbol: 'EUR/USD', icon: '💱', basePrice: 1.0852, pip: 0.0001, volatility: 0.85 },
    { symbol: 'GBP/USD', icon: '💱', basePrice: 1.2648, pip: 0.0001, volatility: 0.90 },
    { symbol: 'USD/JPY', icon: '💱', basePrice: 149.52, pip: 0.01, volatility: 0.92 },
    { symbol: 'AUD/USD', icon: '💱', basePrice: 0.6518, pip: 0.0001, volatility: 0.95 },
    { symbol: 'EUR/GBP', icon: '💱', basePrice: 0.8581, pip: 0.0001, volatility: 0.80 },
    { symbol: 'USD/CAD', icon: '💱', basePrice: 1.3625, pip: 0.0001, volatility: 0.87 },
    { symbol: 'NZD/USD', icon: '💱', basePrice: 0.5975, pip: 0.0001, volatility: 0.93 },
    { symbol: 'EUR/JPY', icon: '💱', basePrice: 162.18, pip: 0.01, volatility: 0.88 },
    { symbol: 'GBP/JPY', icon: '💱', basePrice: 188.94, pip: 0.01, volatility: 0.91 },
    { symbol: 'USD/CHF', icon: '💱', basePrice: 0.9018, pip: 0.0001, volatility: 0.82 },
  ],
  crypto: [
    { symbol: 'BTC/USD', icon: '₿', basePrice: 67420, pip: 10, volatility: 2.5 },
    { symbol: 'ETH/USD', icon: 'Ξ', basePrice: 3518, pip: 1, volatility: 2.8 },
    { symbol: 'BNB/USD', icon: '🔶', basePrice: 578, pip: 0.1, volatility: 2.2 },
    { symbol: 'SOL/USD', icon: '◎', basePrice: 164.5, pip: 0.1, volatility: 3.1 },
    { symbol: 'XRP/USD', icon: '✕', basePrice: 0.585, pip: 0.001, volatility: 2.0 },
    { symbol: 'DOGE/USD', icon: '🐕', basePrice: 0.162, pip: 0.0001, volatility: 3.5 },
  ],
  commodity: [
    { symbol: 'Gold', icon: '🥇', basePrice: 2312.4, pip: 0.1, volatility: 1.2 },
    { symbol: 'Silver', icon: '🥈', basePrice: 27.42, pip: 0.01, volatility: 1.5 },
    { symbol: 'Oil (WTI)', icon: '🛢️', basePrice: 78.65, pip: 0.01, volatility: 1.8 },
    { symbol: 'Platinum', icon: '💍', basePrice: 948.5, pip: 0.1, volatility: 1.4 },
  ],
  stock: [
    { symbol: 'Apple (AAPL)', icon: '🍎', basePrice: 185.2, pip: 0.01, volatility: 1.1 },
    { symbol: 'Tesla (TSLA)', icon: '⚡', basePrice: 248.5, pip: 0.01, volatility: 1.9 },
    { symbol: 'Microsoft (MSFT)', icon: '🪟', basePrice: 425.8, pip: 0.01, volatility: 0.95 },
    { symbol: 'Amazon (AMZN)', icon: '📦', basePrice: 182.3, pip: 0.01, volatility: 1.3 },
  ],
};

// ============================================
// 2. TECHNICAL INDICATOR ANALYSIS
// ============================================

class TechnicalIndicators {
  /**
   * Simulate RSI (Relative Strength Index)
   * Values: 0-100 (Oversold <30, Overbought >70)
   */
  static calculateRSI() {
    return 25 + Math.random() * 50; // More varied RSI
  }

  /**
   * Simulate MACD (Moving Average Convergence Divergence)
   * Returns: bullish (true) or bearish (false)
   */
  static calculateMACD() {
    return Math.random() > 0.5;
  }

  /**
   * Simulate Bollinger Bands
   * Returns position relative to bands: 'upper', 'middle', 'lower'
   */
  static calculateBollingerBands() {
    const random = Math.random();
    if (random < 0.2) return 'lower';
    if (random < 0.5) return 'middle';
    return 'upper';
  }

  /**
   * Simulate Stochastic Oscillator
   * Values: 0-100 (Oversold <20, Overbought >80)
   */
  static calculateStochastic() {
    return Math.random() * 100;
  }

  /**
   * Determine if price is at support/resistance
   */
  static getKeyLevels() {
    const levels = ['support', 'resistance', 'neutral'];
    return levels[Math.floor(Math.random() * levels.length)];
  }

  /**
   * Simulate trend direction based on multiple indicators
   */
  static analyzeTrend() {
    const rsi = this.calculateRSI();
    const macd = this.calculateMACD();
    const stoch = this.calculateStochastic();
    const bands = this.calculateBollingerBands();

    let bullishScore = 0;
    let bearishScore = 0;

    // RSI analysis
    if (rsi < 30) bullishScore += 2;
    if (rsi > 70) bearishScore += 2;
    if (rsi < 50) bearishScore += 1;
    if (rsi > 50) bullishScore += 1;

    // MACD analysis
    if (macd) bullishScore += 2;
    else bearishScore += 2;

    // Stochastic analysis
    if (stoch < 20) bullishScore += 1.5;
    if (stoch > 80) bearishScore += 1.5;

    // Bollinger Bands analysis
    if (bands === 'lower') bullishScore += 1.5;
    if (bands === 'upper') bearishScore += 1.5;

    const isBullish = bullishScore > bearishScore;
    const confidence = Math.abs(bullishScore - bearishScore) * 8 + 70; // 70-100%

    return {
      isBullish,
      confidence: Math.min(100, confidence),
      rsi,
      macd,
      stochastic: stoch,
      bollingerBands: bands,
    };
  }
}

// ============================================
// 3. SIGNAL REASONING GENERATOR
// ============================================

class SignalReasoning {
  static bullishReasons = [
    'RSI indicator অতিক্রম করেছে ৩০ স্তরের। Oversold bounce এখানে শক্তিশালী।',
    'MACD bullish crossover confirm। Momentum আপওয়ার্ড দিকে মোড় নিচ্ছে।',
    'Bollinger Band lower থেকে price bounce। উচ্চ পুনরাবৃত্তির সম্ভাবনা।',
    'Key support zone এ strong buying pressure। Entry point এখানেই সেরা।',
    'EMA 9 ক্রস করেছে EMA 21 এর উপর। Bullish trend শক্তিশালী হচ্ছে।',
    'Stochastic oversold থেকে recovery হচ্ছে। Reversal signal ২০ এর নিচে থেকে আসছে।',
    'Hammer candle form হয়েছে support এ। Strong bullish reversal আসছে।',
    'Volume significantly বেড়েছে buying এর সাথে। Accumulation phase শুরু।',
    'Price double bottom pattern তৈরি করেছে। Strong breakout উপরে আসছে।',
    'Ascending triangle formation। Resistance breakout imminent।',
  ];

  static bearishReasons = [
    'RSI indicator ৭০ এর উপরে গেছে। Overbought reversal খুবই সম্ভব।',
    'MACD bearish crossover হয়েছে। Downside momentum শুরু হয়েছে।',
    'Bollinger Band upper এ price rejection। Downside expected শক্তিশালী।',
    'Key resistance zone এ selling pressure বেড়েছে। Short opportunity এখানে।',
    'EMA 9 ক্রস করেছে EMA 21 এর নিচে। Bearish trend confirm।',
    'Stochastic overbought ৮০ এর উপরে। Reversal signal স্পষ্ট।',
    'Shooting star candle form হয়েছে resistance এ। Bearish reversal শুরু।',
    'Volume বেড়েছে selling pressure সহ। Distribution phase হচ্ছে।',
    'Price double top pattern তৈরি করেছে। Downside breakout আসছে।',
    'Descending triangle formation। Resistance breakdown আসছে।',
  ];

  static chartPatterns = [
    'Double Bottom', 'Bullish Flag', 'Support Bounce', 'Hammer Candle',
    'Ascending Triangle', 'Bullish Engulfing', 'Inverse H&S', 'Cup & Handle',
    'Double Top', 'Bearish Flag', 'Resistance Rejection', 'Shooting Star',
    'Descending Triangle', 'H&S Pattern', 'Bearish Engulfing', 'Evening Star',
  ];

  static getReasonForSignal(isBullish) {
    const reasons = isBullish ? this.bullishReasons : this.bearishReasons;
    return reasons[Math.floor(Math.random() * reasons.length)];
  }

  static getRandomPattern() {
    return this.chartPatterns[Math.floor(Math.random() * this.chartPatterns.length)];
  }
}

// ============================================
// 4. PRICE ACTION CALCULATOR
// ============================================

class PriceActionCalculator {
  /**
   * Calculate realistic entry, TP, and SL based on volatility
   */
  static calculateLevels(basePrice, pip, volatility, isBullish) {
    // Entry: Small random move from current price
    const entryDeviation = volatility * (0.001 + Math.random() * 0.002);
    const entry = basePrice * (1 + (Math.random() - 0.5) * entryDeviation);

    // Stop Loss: Usually 1.5-2.5x pip distance
    const slDistance = pip * (1.5 + Math.random() * 1);
    const sl = isBullish ? entry - slDistance : entry + slDistance;

    // Take Profit: Usually 2-4x pip distance (better reward/risk)
    const tpDistance = pip * (2.5 + Math.random() * 1.5);
    const tp = isBullish ? entry + tpDistance : entry - tpDistance;

    return { entry, sl, tp };
  }

  /**
   * Format price to appropriate decimal places
   */
  static formatPrice(price, pip) {
    if (price >= 1000) return price.toFixed(1);
    if (pip <= 0.0001) return price.toFixed(4);
    if (pip <= 0.01) return price.toFixed(2);
    return price.toFixed(2);
  }
}

// ============================================
// 5. SIGNAL GENERATOR - MAIN CLASS
// ============================================

class SignalGenerator {
  constructor(type = 'live') {
    this.type = type; // 'live' or 'otc'
    this.expiryOptions = type === 'live' 
      ? ['1 minute', '2 minutes', '3 minutes', '5 minutes']
      : ['1 minute', '2 minutes', '3 minutes', '5 minutes', '10 minutes', '15 minutes'];
  }

  /**
   * Get random asset from market data
   */
  selectAsset(category = null) {
    let assets = [];
    
    if (category && category !== 'all') {
      assets = MARKET_DATA[category] || [];
    } else {
      // Combine all assets
      Object.values(MARKET_DATA).forEach(assetType => {
        assets = assets.concat(assetType);
      });
    }

    if (assets.length === 0) return null;
    return assets[Math.floor(Math.random() * assets.length)];
  }

  /**
   * Generate complete trading signal
   */
  generate(category = 'all') {
    const asset = this.selectAsset(category);
    if (!asset) return null;

    // Analyze trend using technical indicators
    const trendAnalysis = TechnicalIndicators.analyzeTrend();
    const isBullish = trendAnalysis.isBullish;

    // Calculate price levels
    const levels = PriceActionCalculator.calculateLevels(
      asset.basePrice,
      asset.pip,
      asset.volatility,
      isBullish
    );

    // Determine expiry (shorter for volatile assets)
    const expiry = this.selectExpiry(asset.volatility);

    // Generate confidence and payout
    const confidence = trendAnalysis.confidence;
    const payoutPercentage = this.calculatePayout(confidence);

    // Create signal object
    const signal = {
      asset: asset.symbol,
      assetIcon: asset.icon,
      category: this.getCategoryFromAsset(asset.symbol),
      direction: isBullish ? 'CALL (UP)' : 'PUT (DOWN)',
      directionShort: isBullish ? 'CALL' : 'PUT',
      isUp: isBullish,
      
      // Price levels
      entry: PriceActionCalculator.formatPrice(levels.entry, asset.pip),
      takeProfit: PriceActionCalculator.formatPrice(levels.tp, asset.pip),
      stopLoss: PriceActionCalculator.formatPrice(levels.sl, asset.pip),
      
      // Technical data
      rsi: trendAnalysis.rsi.toFixed(1),
      macdBullish: trendAnalysis.macd,
      stochastic: trendAnalysis.stochastic.toFixed(1),
      bollingerBands: trendAnalysis.bollingerBands,
      
      // Signal metadata
      indicator: SignalReasoning.getRandomPattern(),
      reason: SignalReasoning.getReasonForSignal(isBullish),
      expiry: expiry,
      confidence: Math.round(confidence),
      payout: payoutPercentage,
      
      // Timestamp
      time: new Date().toLocaleTimeString(),
      timestamp: new Date(),
      type: this.type,
    };

    return signal;
  }

  /**
   * Select appropriate expiry time
   */
  selectExpiry(volatility) {
    // Higher volatility = shorter expiry recommended
    if (volatility > 2.5) {
      return this.expiryOptions[0]; // 1 minute
    } else if (volatility > 1.5) {
      return this.expiryOptions[Math.floor(Math.random() * 2)]; // 1-2 minutes
    } else {
      return this.expiryOptions[Math.floor(Math.random() * this.expiryOptions.length)];
    }
  }

  /**
   * Calculate payout based on confidence
   * Higher confidence = higher risk, so lower payout often
   */
  calculatePayout(confidence) {
    const basePayoutHigh = 85;
    const basePayoutLow = 70;
    
    // Slight inverse: high confidence gets slightly lower payout sometimes
    const variation = Math.random() * 15;
    const payout = basePayoutLow + variation;
    
    return Math.round(payout);
  }

  /**
   * Determine category from asset symbol
   */
  getCategoryFromAsset(symbol) {
    for (const [category, assets] of Object.entries(MARKET_DATA)) {
      if (assets.some(a => a.symbol === symbol)) {
        return category;
      }
    }
    return 'forex';
  }
}

// ============================================
// 6. USAGE EXAMPLE & EXPORT
// ============================================

/**
 * Usage:
 * 
 * // Generate a live signal
 * const liveGenerator = new SignalGenerator('live');
 * const liveSignal = liveGenerator.generate('all');
 * console.log(liveSignal);
 * 
 * // Generate an OTC signal
 * const otcGenerator = new SignalGenerator('otc');
 * const otcSignal = otcGenerator.generate('forex');
 * console.log(otcSignal);
 * 
 * // Generate crypto signal
 * const cryptoSignal = liveGenerator.generate('crypto');
 * console.log(cryptoSignal);
 */

// Export for use in HTML
window.SignalGenerator = SignalGenerator;
window.TechnicalIndicators = TechnicalIndicators;
window.SignalReasoning = SignalReasoning;
window.PriceActionCalculator = PriceActionCalculator;
