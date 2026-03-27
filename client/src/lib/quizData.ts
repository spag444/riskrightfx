// ============================================================
// QUIZ DATA — RiskRight FX CFD Trading Course
// 3–5 questions per module, multiple choice with one correct answer
// ============================================================

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ModuleQuiz {
  moduleId: number;
  questions: QuizQuestion[];
}

export const quizzes: ModuleQuiz[] = [
  {
    moduleId: 1,
    questions: [
      {
        question: "What does CFD stand for?",
        options: ["Contract for Difference", "Currency Forward Deal", "Capital Flow Derivative", "Commodity Futures Deal"],
        correctIndex: 0,
        explanation: "CFD stands for Contract for Difference — a financial derivative that lets you profit from price movements without owning the underlying asset.",
      },
      {
        question: "When you 'go long' on a CFD, you are betting that the price will:",
        options: ["Fall", "Stay the same", "Rise", "Become volatile"],
        correctIndex: 2,
        explanation: "Going long means buying a CFD expecting the price to rise. You profit if the price increases above your entry.",
      },
      {
        question: "Which of the following is NOT a market you can trade with CFDs?",
        options: ["Forex", "Indices", "Physical real estate", "Commodities"],
        correctIndex: 2,
        explanation: "CFDs cover forex, indices, commodities, stocks, and crypto — but not physical real estate, which requires direct ownership.",
      },
      {
        question: "What does leverage do in CFD trading?",
        options: ["Reduces your position size", "Amplifies both profits and losses", "Eliminates risk", "Locks in a fixed profit"],
        correctIndex: 1,
        explanation: "Leverage allows you to control a larger position with a smaller deposit, amplifying both potential gains and losses.",
      },
    ],
  },
  {
    moduleId: 2,
    questions: [
      {
        question: "What is the primary role of a CFD broker?",
        options: ["To trade on your behalf", "To provide a platform and execute your orders", "To guarantee profits", "To set market prices"],
        correctIndex: 1,
        explanation: "A broker provides the trading platform, executes your orders, and gives you access to markets — they do not trade for you or guarantee profits.",
      },
      {
        question: "What does 'spread' mean in CFD trading?",
        options: ["The difference between the buy and sell price", "The broker's commission fee", "The daily price range", "The leverage ratio"],
        correctIndex: 0,
        explanation: "The spread is the difference between the bid (sell) and ask (buy) price. It is the primary cost of trading with most brokers.",
      },
      {
        question: "Which of the following is a key factor when choosing a broker?",
        options: ["The broker's office location", "Regulation and licensing", "The number of employees", "The broker's social media following"],
        correctIndex: 1,
        explanation: "Regulation is critical — a regulated broker is overseen by a financial authority, protecting your funds and ensuring fair practices.",
      },
    ],
  },
  {
    moduleId: 3,
    questions: [
      {
        question: "What is the purpose of a trading journal?",
        options: ["To store broker login details", "To track trades, review performance, and identify patterns", "To calculate tax automatically", "To copy other traders' strategies"],
        correctIndex: 1,
        explanation: "A trading journal records your entries, exits, reasoning, and outcomes — allowing you to review performance and improve over time.",
      },
      {
        question: "Which chart type shows the open, high, low, and close of a candle?",
        options: ["Line chart", "Bar chart", "Candlestick chart", "Pie chart"],
        correctIndex: 2,
        explanation: "Candlestick charts display the open, high, low, and close (OHLC) for each time period, giving the most complete price picture.",
      },
      {
        question: "What does a demo account allow you to do?",
        options: ["Trade with real money risk-free", "Practice trading with virtual funds", "Access exclusive broker signals", "Trade without a broker"],
        correctIndex: 1,
        explanation: "A demo account uses virtual money to simulate real trading conditions — ideal for practising strategies without financial risk.",
      },
    ],
  },
  {
    moduleId: 4,
    questions: [
      {
        question: "What does a bullish candlestick typically indicate?",
        options: ["Price closed lower than it opened", "Price closed higher than it opened", "Price did not move", "High volatility with no direction"],
        correctIndex: 1,
        explanation: "A bullish (green/white) candle means the closing price was higher than the opening price — buyers were in control.",
      },
      {
        question: "What does the 'wick' (shadow) of a candlestick represent?",
        options: ["The average price", "The opening price only", "The highest and lowest prices reached during the period", "The closing price"],
        correctIndex: 2,
        explanation: "The upper wick shows the highest price reached; the lower wick shows the lowest price. The body shows open-to-close range.",
      },
      {
        question: "A Doji candlestick pattern typically signals:",
        options: ["Strong bullish momentum", "Strong bearish momentum", "Indecision in the market", "A confirmed trend reversal"],
        correctIndex: 2,
        explanation: "A Doji has a very small body (open ≈ close), indicating indecision between buyers and sellers. Context determines its significance.",
      },
      {
        question: "What is a 'Hammer' candlestick pattern?",
        options: ["A long upper wick with a small body at the bottom", "A long lower wick with a small body at the top", "Two candles of equal size", "A candle with no wicks"],
        correctIndex: 1,
        explanation: "A Hammer has a long lower wick and small body at the top, suggesting buyers rejected lower prices — often a bullish reversal signal.",
      },
    ],
  },
  {
    moduleId: 5,
    questions: [
      {
        question: "What is a support level?",
        options: ["A price level where selling pressure is strong", "A price level where buying interest tends to hold the price up", "The broker's minimum deposit requirement", "The highest price ever reached"],
        correctIndex: 1,
        explanation: "Support is a price zone where demand is strong enough to prevent the price from falling further — buyers step in at this level.",
      },
      {
        question: "What happens when price 'breaks' a resistance level?",
        options: ["The trade is automatically closed", "The resistance often becomes new support", "The market closes for the day", "The broker charges an extra fee"],
        correctIndex: 1,
        explanation: "When price breaks above resistance, that level often flips to become new support — a key concept in technical analysis.",
      },
      {
        question: "Which of the following best describes a 'range-bound' market?",
        options: ["Price is in a strong uptrend", "Price is bouncing between support and resistance", "Price is falling sharply", "Price is at an all-time high"],
        correctIndex: 1,
        explanation: "A range-bound market oscillates between a defined support and resistance level, with no clear directional trend.",
      },
    ],
  },
  {
    moduleId: 6,
    questions: [
      {
        question: "What does a moving average primarily show?",
        options: ["Future price predictions", "The average price over a specific period, smoothing out noise", "The highest price in a period", "The broker's recommended entry"],
        correctIndex: 1,
        explanation: "A moving average calculates the average closing price over a set number of periods, helping identify the underlying trend direction.",
      },
      {
        question: "What does RSI stand for?",
        options: ["Relative Strength Index", "Real-time Signal Indicator", "Risk Sensitivity Index", "Resistance Support Indicator"],
        correctIndex: 0,
        explanation: "RSI (Relative Strength Index) measures the speed and magnitude of price changes, used to identify overbought or oversold conditions.",
      },
      {
        question: "An RSI reading above 70 typically indicates:",
        options: ["The asset is oversold", "The asset is overbought", "A strong buy signal", "Low volatility"],
        correctIndex: 1,
        explanation: "RSI above 70 suggests the asset may be overbought — meaning price has risen too fast and a pullback could be due.",
      },
      {
        question: "What does MACD stand for?",
        options: ["Moving Average Convergence Divergence", "Market Acceleration and Correction Data", "Maximum Allowable Capital Drawdown", "Multi-Asset Chart Display"],
        correctIndex: 0,
        explanation: "MACD (Moving Average Convergence Divergence) tracks the relationship between two moving averages to signal momentum changes.",
      },
    ],
  },
  {
    moduleId: 7,
    questions: [
      {
        question: "What is the '1% Rule' in risk management?",
        options: ["Never risk more than 1% of your account on a single trade", "Always aim for 1% profit per trade", "Use 1:1 risk-to-reward ratio", "Set your stop loss 1 pip away"],
        correctIndex: 0,
        explanation: "The 1% Rule means risking no more than 1% of your total account balance on any single trade, protecting you from large drawdowns.",
      },
      {
        question: "What is a stop-loss order?",
        options: ["An order to take profit at a target price", "An order that automatically closes a losing trade at a predefined price", "A broker fee for holding positions overnight", "A limit on how many trades you can open"],
        correctIndex: 1,
        explanation: "A stop-loss automatically closes your trade if price moves against you to a specified level, capping your maximum loss.",
      },
      {
        question: "What does a 1:3 risk-to-reward ratio mean?",
        options: ["You risk $3 to make $1", "You risk $1 to make $3", "You win 3 trades for every 1 loss", "Your stop loss is 3x your take profit"],
        correctIndex: 1,
        explanation: "A 1:3 R:R means for every $1 you risk, you aim to make $3 in profit. This allows profitability even with a 50% win rate.",
      },
      {
        question: "What is a drawdown?",
        options: ["A withdrawal from your trading account", "The peak-to-trough decline in account value over a period", "A type of chart pattern", "The broker's daily fee"],
        correctIndex: 1,
        explanation: "Drawdown measures the decline from an account's peak value to its lowest point before recovering — a key measure of risk.",
      },
      {
        question: "Why is position sizing important?",
        options: ["It determines how many charts you can open", "It controls how much capital is at risk per trade", "It sets the broker's commission", "It determines the spread"],
        correctIndex: 1,
        explanation: "Position sizing determines how many units/lots to trade based on your risk tolerance, ensuring consistent risk per trade.",
      },
    ],
  },
  {
    moduleId: 8,
    questions: [
      {
        question: "What is a trend in financial markets?",
        options: ["A random price movement", "A sustained directional movement in price over time", "A one-day price spike", "A broker's price recommendation"],
        correctIndex: 1,
        explanation: "A trend is a sustained movement in one direction — uptrend (higher highs and higher lows) or downtrend (lower highs and lower lows).",
      },
      {
        question: "What defines an uptrend?",
        options: ["Lower highs and lower lows", "Higher highs and higher lows", "Flat price movement", "Alternating up and down days"],
        correctIndex: 1,
        explanation: "An uptrend is characterised by a series of higher highs and higher lows — each rally exceeds the previous, and each pullback holds above the prior low.",
      },
      {
        question: "What is a trendline?",
        options: ["A horizontal line at the all-time high", "A diagonal line connecting a series of highs or lows to define trend direction", "The broker's price feed", "A moving average indicator"],
        correctIndex: 1,
        explanation: "A trendline connects successive highs (in a downtrend) or lows (in an uptrend) to visually define the trend's direction and slope.",
      },
    ],
  },
  {
    moduleId: 9,
    questions: [
      {
        question: "What is a breakout in trading?",
        options: ["When a trader exits a losing position", "When price moves beyond a defined support or resistance level with momentum", "A broker error causing slippage", "A gap in the price chart"],
        correctIndex: 1,
        explanation: "A breakout occurs when price moves decisively through a key support or resistance level, often signalling the start of a new trend.",
      },
      {
        question: "What is a 'false breakout' (fakeout)?",
        options: ["A breakout that leads to a strong trend", "When price briefly breaks a level but quickly reverses back", "A breakout on low volume", "A breakout in a sideways market"],
        correctIndex: 1,
        explanation: "A false breakout (fakeout) is when price temporarily breaks a key level but fails to sustain the move, trapping breakout traders.",
      },
      {
        question: "Which factor increases the reliability of a breakout?",
        options: ["Low trading volume", "High trading volume confirming the move", "A small price candle", "The breakout happening overnight"],
        correctIndex: 1,
        explanation: "High volume on a breakout confirms strong participation and conviction, making the move more likely to sustain.",
      },
    ],
  },
  {
    moduleId: 10,
    questions: [
      {
        question: "What is a Head and Shoulders pattern?",
        options: ["A continuation pattern signalling more upside", "A reversal pattern with three peaks — the middle being the highest", "A support and resistance zone", "A moving average crossover signal"],
        correctIndex: 1,
        explanation: "Head and Shoulders is a bearish reversal pattern with three peaks: a higher middle peak (head) flanked by two lower peaks (shoulders).",
      },
      {
        question: "What does a Double Top pattern signal?",
        options: ["A bullish continuation", "A bearish reversal after two failed attempts to break resistance", "A new all-time high", "A period of low volatility"],
        correctIndex: 1,
        explanation: "A Double Top forms when price tests a resistance level twice and fails, signalling that buyers are exhausted and a reversal is likely.",
      },
      {
        question: "What is a flag pattern?",
        options: ["A long-term reversal pattern", "A short consolidation against the trend, followed by continuation", "A pattern only found on daily charts", "A bearish signal in all markets"],
        correctIndex: 1,
        explanation: "A flag is a brief consolidation (the flag) after a sharp move (the pole), typically resolving in the direction of the prior trend.",
      },
    ],
  },
  {
    moduleId: 11,
    questions: [
      {
        question: "What is Fibonacci retracement used for?",
        options: ["Calculating broker fees", "Identifying potential support and resistance levels based on key ratios", "Predicting exact future prices", "Setting automatic stop losses"],
        correctIndex: 1,
        explanation: "Fibonacci retracement levels (23.6%, 38.2%, 61.8%) identify potential pullback zones where price may find support or resistance.",
      },
      {
        question: "Which Fibonacci level is considered the 'golden ratio'?",
        options: ["23.6%", "38.2%", "50%", "61.8%"],
        correctIndex: 3,
        explanation: "The 61.8% level is the 'golden ratio' — derived from the Fibonacci sequence and widely watched by traders as a key retracement level.",
      },
      {
        question: "When applying Fibonacci retracement, you draw from:",
        options: ["Any two random points", "A significant swing low to swing high (or vice versa)", "The moving average to the price", "The open to the close of a candle"],
        correctIndex: 1,
        explanation: "Fibonacci retracement is drawn from a significant swing low to swing high (in an uptrend) or swing high to swing low (in a downtrend).",
      },
    ],
  },
  {
    moduleId: 12,
    questions: [
      {
        question: "What does 'multi-timeframe analysis' mean?",
        options: ["Trading on multiple brokers simultaneously", "Analysing price action across different chart timeframes to align trades", "Using multiple indicators on one chart", "Opening trades on multiple assets at once"],
        correctIndex: 1,
        explanation: "Multi-timeframe analysis involves reviewing higher timeframes for trend direction and lower timeframes for precise entry timing.",
      },
      {
        question: "In a top-down approach, which timeframe do you analyse first?",
        options: ["The lowest timeframe (e.g., 1-minute)", "The highest timeframe (e.g., weekly or daily)", "The timeframe you plan to trade on", "All timeframes simultaneously"],
        correctIndex: 1,
        explanation: "Top-down analysis starts with the highest timeframe to establish the dominant trend, then drills down for entry precision.",
      },
      {
        question: "Why is it important to align your trade with the higher timeframe trend?",
        options: ["It guarantees a winning trade", "It increases the probability of success by trading with the dominant momentum", "It reduces broker fees", "It eliminates the need for a stop loss"],
        correctIndex: 1,
        explanation: "Trading in the direction of the higher timeframe trend puts the market's momentum on your side, improving your win probability.",
      },
    ],
  },
  {
    moduleId: 13,
    questions: [
      {
        question: "What is a harmonic pattern in trading?",
        options: ["A pattern based on musical theory", "A geometric price pattern using Fibonacci ratios to predict reversals", "A pattern only visible on weekly charts", "A broker-generated signal"],
        correctIndex: 1,
        explanation: "Harmonic patterns (e.g., Gartley, Bat, Butterfly) use specific Fibonacci ratios to identify potential reversal zones with high precision.",
      },
      {
        question: "What is the Potential Reversal Zone (PRZ) in harmonic trading?",
        options: ["A guaranteed profit target", "The area where multiple Fibonacci levels converge, signalling a likely reversal", "The broker's spread zone", "A chart pattern completion point"],
        correctIndex: 1,
        explanation: "The PRZ is where multiple Fibonacci measurements converge, creating a high-probability zone where price may reverse direction.",
      },
      {
        question: "Which harmonic pattern is known as the 'perfect' pattern?",
        options: ["Shark", "Crab", "Gartley", "Cypher"],
        correctIndex: 2,
        explanation: "The Gartley pattern is often called the 'perfect' harmonic pattern — it was the first to be documented and uses the 0.618 retracement at point B.",
      },
    ],
  },
  {
    moduleId: 14,
    questions: [
      {
        question: "What is fundamental analysis in trading?",
        options: ["Analysing price charts and patterns", "Evaluating economic data, news, and financial reports to assess asset value", "Using mathematical indicators only", "Copying other traders' positions"],
        correctIndex: 1,
        explanation: "Fundamental analysis examines economic indicators, central bank policy, earnings reports, and news to determine an asset's intrinsic value.",
      },
      {
        question: "Which economic event typically causes the most volatility in forex markets?",
        options: ["A company's earnings report", "Central bank interest rate decisions", "Stock market opening times", "Commodity price updates"],
        correctIndex: 1,
        explanation: "Central bank decisions (e.g., Federal Reserve rate changes) are among the most market-moving events in forex, affecting currency valuations globally.",
      },
      {
        question: "What does a higher interest rate typically do to a country's currency?",
        options: ["Weakens it", "Has no effect", "Strengthens it by attracting foreign capital", "Makes it more volatile only"],
        correctIndex: 2,
        explanation: "Higher interest rates attract foreign investment seeking better returns, increasing demand for that currency and strengthening its value.",
      },
    ],
  },
  {
    moduleId: 15,
    questions: [
      {
        question: "What is a trading strategy?",
        options: ["A broker's recommended trade list", "A defined set of rules for entering, managing, and exiting trades", "A random approach to the market", "A fixed profit target"],
        correctIndex: 1,
        explanation: "A trading strategy is a systematic plan with defined rules for entries, exits, risk management, and position sizing — removing emotional decision-making.",
      },
      {
        question: "What is backtesting?",
        options: ["Trading in reverse on a demo account", "Testing a strategy on historical price data to evaluate its performance", "Reviewing your broker's past prices", "Analysing a competitor's trading results"],
        correctIndex: 1,
        explanation: "Backtesting applies your strategy rules to historical data to see how it would have performed — helping validate the edge before risking real capital.",
      },
      {
        question: "What does 'edge' mean in trading?",
        options: ["The broker's advantage over the trader", "A statistical advantage that makes a strategy profitable over many trades", "The sharpest candlestick pattern", "The maximum leverage available"],
        correctIndex: 1,
        explanation: "An edge is a repeatable statistical advantage — a set of conditions where your strategy wins more (or wins larger) than it loses over time.",
      },
    ],
  },
  {
    moduleId: 16,
    questions: [
      {
        question: "What is trading psychology primarily concerned with?",
        options: ["Chart pattern recognition", "Managing emotions and mental biases that affect trading decisions", "Calculating position sizes", "Choosing the right broker"],
        correctIndex: 1,
        explanation: "Trading psychology addresses how emotions like fear, greed, and overconfidence affect decision-making — often the biggest factor in trader failure.",
      },
      {
        question: "What is 'revenge trading'?",
        options: ["Trading to recover losses immediately after a losing trade, driven by emotion", "A strategy for trending markets", "A type of scalping technique", "Trading against the trend"],
        correctIndex: 0,
        explanation: "Revenge trading is emotionally-driven trading after a loss, attempting to 'win back' money quickly — often leading to larger losses.",
      },
      {
        question: "What does FOMO stand for in trading?",
        options: ["Fear Of Missing Out", "Fixed Order Management Option", "Fundamental Oscillator Momentum Output", "Forward Order Market Operation"],
        correctIndex: 0,
        explanation: "FOMO (Fear Of Missing Out) causes traders to enter trades impulsively when they see price moving, often at the worst possible time.",
      },
      {
        question: "How can a trading plan help with psychology?",
        options: ["It guarantees profits", "It removes the need for analysis", "It provides predefined rules that reduce emotional decision-making", "It automatically executes trades"],
        correctIndex: 2,
        explanation: "A trading plan sets clear rules before the market opens, reducing the influence of in-the-moment emotions on your decisions.",
      },
    ],
  },
  {
    moduleId: 17,
    questions: [
      {
        question: "What is Smart Money Concepts (SMC)?",
        options: ["A savings account strategy", "A trading framework that tracks institutional order flow and market structure", "A broker's premium service", "A government financial regulation"],
        correctIndex: 1,
        explanation: "SMC is a trading approach that analyses how large institutions (banks, hedge funds) move markets, identifying their footprints to trade alongside them.",
      },
      {
        question: "What is an 'Order Block' in SMC?",
        options: ["A broker's trade restriction", "The last opposing candle before a strong impulsive move — a zone of institutional interest", "A support/resistance line", "A candlestick pattern"],
        correctIndex: 1,
        explanation: "An Order Block is the last bearish candle before a bullish impulse (or vice versa), representing where institutions placed large orders.",
      },
      {
        question: "What does 'liquidity grab' mean in SMC?",
        options: ["A broker taking your funds", "When price sweeps beyond a key level to trigger stop losses before reversing", "A high-volume trading session", "A breakout with strong momentum"],
        correctIndex: 1,
        explanation: "A liquidity grab (stop hunt) is when price temporarily moves beyond a key level to trigger retail stop losses, providing liquidity for institutions to fill large orders.",
      },
      {
        question: "What is a 'Change of Character' (CHoCH) in SMC?",
        options: ["A trader changing their strategy", "A shift in market structure that signals a potential trend reversal", "A broker changing their spreads", "A candlestick pattern"],
        correctIndex: 1,
        explanation: "CHoCH occurs when price breaks the previous swing high (in a downtrend) or swing low (in an uptrend), signalling a potential structural shift.",
      },
    ],
  },
  {
    moduleId: 18,
    questions: [
      {
        question: "What is a prop firm (proprietary trading firm)?",
        options: ["A broker that offers high leverage", "A company that provides traders with capital to trade in exchange for a profit split", "A government trading institution", "A type of hedge fund for retail traders"],
        correctIndex: 1,
        explanation: "A prop firm funds traders with capital, taking a share of the profits. Traders must pass an evaluation to prove consistency before receiving funding.",
      },
      {
        question: "What is the typical purpose of a prop firm 'challenge'?",
        options: ["To teach you trading strategies", "To evaluate a trader's consistency and risk management before providing capital", "To collect subscription fees", "To test your broker connection speed"],
        correctIndex: 1,
        explanation: "A prop firm challenge tests whether a trader can hit profit targets while respecting drawdown limits — proving they can manage risk consistently.",
      },
      {
        question: "What is the most common reason traders fail prop firm challenges?",
        options: ["Using the wrong broker", "Violating drawdown rules due to poor risk management", "Trading too few instruments", "Not using enough leverage"],
        correctIndex: 1,
        explanation: "Most challenge failures come from breaching maximum drawdown limits — usually caused by oversizing positions or revenge trading after losses.",
      },
    ],
  },
  {
    moduleId: 19,
    questions: [
      {
        question: "What is the most important habit for long-term trading success?",
        options: ["Finding the perfect indicator", "Consistent journaling, reviewing, and refining your process", "Trading as many hours as possible", "Copying successful traders exactly"],
        correctIndex: 1,
        explanation: "Consistent review and refinement — through journaling and honest performance analysis — is the foundation of long-term improvement in trading.",
      },
      {
        question: "What does 'process over outcome' mean in trading?",
        options: ["Focus only on profits, not how you trade", "Judge your performance on whether you followed your rules, not just the result", "Ignore losing trades", "Change your strategy after every loss"],
        correctIndex: 1,
        explanation: "A single trade's outcome is partly random. Focusing on executing your process correctly ensures long-term edge, regardless of individual results.",
      },
      {
        question: "What is the key difference between a professional and amateur trader?",
        options: ["Professionals use more indicators", "Professionals trade with more capital", "Professionals follow a consistent, rule-based process and manage emotions", "Professionals trade more frequently"],
        correctIndex: 2,
        explanation: "Professional traders have a defined edge, strict risk rules, and emotional discipline. Amateurs often trade impulsively without a consistent process.",
      },
      {
        question: "What should you do after completing this course?",
        options: ["Immediately trade with maximum leverage", "Start a demo account, build a trading plan, and journal every trade", "Wait until you feel 100% confident before trading", "Only trade when the market is trending"],
        correctIndex: 1,
        explanation: "The next step is practical application: demo trade your strategy, build your plan, journal every trade, and review weekly before going live.",
      },
    ],
  },
];

export function getQuizByModuleId(moduleId: number): ModuleQuiz | undefined {
  return quizzes.find((q) => q.moduleId === moduleId);
}
