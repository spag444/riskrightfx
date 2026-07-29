// COURSE DATA — RiskRight FX CFD Trading Course
// 25 modules. Ordered by the master RiskRightFX curriculum (see masterId).
// `id` is the stable storage key and is deliberately NOT sequential.
// Design: "Obsidian Gold" — premium finance academy
// Each module's content is split into pages[] matching the original Canva slide count
// ============================================================

export interface ModulePage {
  title: string;
  body: string;
}

export interface ChartSlide {
  url: string;
  caption: string;
  videoUrl?: string;
}

export interface Module {
  /** Stable internal key. Never renumber — student progress and notes are keyed on this. */
  id: number;
  /** Position in the master RiskRightFX curriculum. Fractional values (e.g. 10.1)
   *  are unnumbered Phase 2 sections that sit between numbered modules.
   *  Undefined for masterclass-tier content. */
  masterId?: number;
  /** Which track this belongs to in the master curriculum. */
  track: "core" | "masterclass";
  slug: string;
  title: string;
  subtitle: string;
  tag: "Beginner" | "Intermediate" | "Advanced";
  pages: ModulePage[];
  keyPoints: string[];
  videoUrl?: string;
  chartSlides?: ChartSlide[];
}

export const modules: Module[] = [
  {
    id: 1,
    masterId: 1,
    track: "core",
    slug: "what-are-cfds",
    title: "What Are CFDs?",
    subtitle: "Introduction to Contracts for Difference",
    tag: "Beginner",
    videoUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/module01_what_are_cfds_1a0e1bbf.mp4",
    pages: [
      {
        title: "Welcome to CFD Trading",
        body: `Welcome to the exciting world of CFD trading! Whether you're new to trading or looking to expand your skills, understanding Contracts for Difference (CFDs) is a crucial first step. CFDs are one of the most versatile financial instruments available, offering access to global markets with unique advantages and risks.\n\nIn this module, you'll learn exactly what a CFD is, how it works mechanically, and why millions of traders worldwide use them as their primary instrument for accessing financial markets.`,
      },
      {
        title: "What Is a CFD?",
        body: `A Contract for Difference (CFD) is a financial derivative that allows traders to speculate on the price movement of an asset without ever owning it. Essentially, you're trading on the difference in an asset's price between the moment you open your position (entry) and the moment you close it (exit).\n\nIf the price moves in your favor, you profit. If it moves against you, you incur a loss. The key distinction: you never take ownership of the underlying asset — whether that's a stock, currency, commodity, or index.`,
      },
      {
        title: "How CFDs Work",
        body: `When you trade a CFD, you enter into an agreement with a broker to exchange the difference in the asset's price. You don't own the underlying asset (e.g., a stock, currency pair, or commodity). Instead, you're speculating on its price movement.\n\nFor example, if you believe the price of Apple stock will rise, you can buy a CFD on Apple. If the price increases from $200 to $220, you profit on the $20 difference per share (minus fees). If the price falls to $180, you lose $20 per share.\n\nKey Concept: CFDs are derivatives, meaning their value is derived from the underlying asset's price. This allows for flexibility but also introduces unique risks.`,
      },
      {
        title: "Going Long vs. Going Short",
        body: `One of the most powerful features of CFDs is the ability to profit in both rising and falling markets.\n\nGoing Long (Buying): You open a buy position when you believe the price will rise. You profit if price increases and lose if price decreases.\n\nGoing Short (Selling): You open a sell position when you believe the price will fall. You profit if price decreases and lose if price increases.\n\nThis two-directional flexibility is what makes CFDs so powerful — traditional stock investors can only profit when prices rise, but CFD traders can profit in any market condition.`,
      },
      {
        title: "Leverage Explained",
        body: `CFDs are leveraged products. This means you only need to deposit a fraction of the full trade value to open a position. This deposit is called the margin.\n\nFor example, if a broker offers 10:1 leverage on gold, you can control a $10,000 position with just $1,000 of your own capital. If gold rises 5%, your $10,000 position gains $500 — a 50% return on your $1,000 margin.\n\nHowever, leverage is a double-edged sword. The same 5% move against you would result in a $500 loss — also 50% of your margin. This is why risk management is absolutely non-negotiable when trading CFDs.`,
      },
      {
        title: "Real-World Example & Key Takeaways",
        body: `Real-World Example: Imagine you're trading a CFD on gold. Gold's spot price is $1,800 per ounce when you open your position. You buy 10 CFDs (representing 10 ounces). If gold rises to $1,850, your profit is $50 per ounce, or $500 total. If it falls to $1,750, you lose $500. All of this happens without you ever owning physical gold.\n\nCFDs provide access to thousands of markets worldwide — forex pairs, stock indices, individual equities, commodities, and cryptocurrencies — all from a single trading account. This accessibility is one of the primary reasons CFDs have become the instrument of choice for active traders globally.`,
      },
    ],
    keyPoints: [
      "CFDs let you trade price movements without owning the asset",
      "You can go long (buy) or short (sell) on any market",
      "Leverage amplifies both profits and losses",
      "CFDs provide access to global markets: forex, stocks, commodities, indices",
      "Always understand the risks before trading with real capital",
    ],
  },
  {
    id: 2,
    masterId: 2,
    track: "core",
    slug: "platforms-and-brokers",
    title: "Platforms & Brokers",
    subtitle: "Choosing the right tools for your trading journey",
    tag: "Beginner",
    videoUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/m02_final_34c40f9e.mp4",
    pages: [
      {
        title: "Choosing Your Broker",
        body: `Choosing the right broker and trading platform is one of the most important decisions you'll make as a CFD trader. Your broker is your gateway to the markets, and your platform is the tool you'll use every single day.\n\nWhen selecting a broker, you need to evaluate regulation and safety first. Always trade with a regulated broker. Look for brokers regulated by the FCA (UK), ASIC (Australia), CySEC (Cyprus), or similar reputable bodies. Regulation protects your funds and ensures fair trading conditions.`,
      },
      {
        title: "Spreads, Fees & Execution",
        body: `Spreads and fees are the cost of doing business. Brokers make money through spreads (the difference between buy and sell prices) and sometimes commissions. Tighter spreads mean lower costs for you. Compare spreads on the instruments you plan to trade.\n\nExecution quality matters enormously. A broker with fast execution and minimal slippage can make a significant difference to your bottom line, especially if you're a short-term trader. Look for brokers that offer ECN or STP execution models for the most transparent pricing.`,
      },
      {
        title: "TradingView — The Charting Standard",
        body: `TradingView is the industry-standard charting platform used by professional traders worldwide. It offers advanced charting tools, hundreds of technical indicators, and a social community of traders. You can connect TradingView to most major brokers for direct order execution.\n\nThe free version of TradingView is powerful enough to get started. As you advance, the paid plans unlock multiple chart layouts, more indicators per chart, and faster data updates. Many professional traders consider TradingView Pro an essential business expense.`,
      },
      {
        title: "MetaTrader 4 & 5",
        body: `MetaTrader 4 (MT4) and MetaTrader 5 (MT5) are the most widely used trading platforms globally. They offer automated trading capabilities through Expert Advisors (EAs), extensive backtesting tools, and a massive library of custom indicators.\n\nMT4 is the classic choice for forex and CFD traders. MT5 is the newer version with more asset classes, additional timeframes, and improved backtesting capabilities. Most brokers support both platforms, and many experienced traders use MT4 for execution while using TradingView for analysis.`,
      },
      {
        title: "Demo Accounts & Getting Started",
        body: `Before risking real money, always start with a demo account. A demo account gives you real market conditions with virtual money, allowing you to practice your strategy, learn the platform, and build confidence without financial risk.\n\nSpend at least 1-3 months on a demo account before transitioning to live trading. Use this time to develop and test your trading strategy, understand how orders work, practice your risk management, and build the discipline of following a trading plan. The goal is to be consistently profitable on demo before going live.`,
      },
    ],
    keyPoints: [
      "Always choose a regulated broker (FCA, ASIC, CySEC)",
      "Compare spreads and commissions before opening an account",
      "TradingView is the gold standard for charting",
      "MT4/MT5 are powerful for automation and backtesting",
      "Start with a demo account before risking real money",
    ],
  },
  {
    id: 3,
    masterId: 3,
    track: "core",
    slug: "setting-up-to-trade",
    title: "Setting Up to Trade",
    subtitle: "Your workspace, charts, and first trade setup",
    tag: "Beginner",
    videoUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/m03_final_f3b3141b.mp4",
    pages: [
      {
        title: "Your Trading Workspace",
        body: `Before you place your first trade, you need to set up your trading environment properly. A well-organized workspace reduces mistakes and helps you make clearer decisions under pressure.\n\nYour trading workspace should be distraction-free. Whether you trade from a desktop, laptop, or mobile device, ensure your screen is clean, your charts are organized, and you have a clear view of the markets you're watching. Many traders use dual monitors — one for charts and one for news/order management.`,
      },
      {
        title: "Clean Chart Setup",
        body: `Chart setup is critical. Start with a clean chart — remove all default indicators and start fresh. Add only what you need. A common beginner mistake is cluttering charts with too many indicators, which leads to analysis paralysis.\n\nStart with price action and one or two key indicators. A moving average to identify trend direction, and perhaps RSI or MACD for momentum confirmation, is more than enough for most strategies. The cleaner your chart, the clearer your thinking.`,
      },
      {
        title: "Timeframe Selection",
        body: `Timeframe selection matters enormously. Different traders use different timeframes based on their style and lifestyle.\n\nDay traders might use 5-minute or 15-minute charts for entries, with 1-hour charts for context. Swing traders prefer 4-hour or daily charts. Position traders use weekly charts. Your timeframe should match your trading style and the time you can dedicate to monitoring the markets.\n\nA common approach is multi-timeframe analysis: use a higher timeframe for direction and context, and a lower timeframe for precise entries and exits.`,
      },
      {
        title: "Price Alerts & Order Types",
        body: `Setting up price alerts is a professional habit. Instead of staring at charts all day, set alerts at key price levels. When price reaches your alert, you review the chart and decide whether to act. This saves time and reduces emotional decision-making.\n\nUnderstanding order types is essential: Market orders execute immediately at the current price. Limit orders execute at your specified price or better. Stop orders trigger when price reaches a specified level. Stop-limit orders combine both. Using the right order type for each situation is a mark of a disciplined trader.`,
      },
      {
        title: "Your First Trade Walkthrough",
        body: `Placing your first trade should be done on a demo account. Here's the step-by-step process: First, identify the market you want to trade and the direction (long or short). Second, determine your entry price, stop loss level, and take profit target. Third, calculate your position size based on your risk percentage. Fourth, place the order with all parameters set. Fifth, monitor and manage the trade according to your plan.\n\nNever enter a trade without knowing your exit — both your stop loss (maximum loss) and your take profit (target gain) should be defined before you click the button.`,
      },
      {
        title: "Building Good Habits from Day One",
        body: `The habits you build in your first weeks of trading will define your career. Start as you mean to go on: always use a stop loss, always calculate your position size, always have a reason for every trade, and always record every trade in your journal.\n\nConsistency in process creates consistency in results. Professional traders don't have "off days" where they abandon their rules. They follow their system regardless of how they feel, what the news says, or what other traders are doing. Build that discipline from your very first trade.`,
      },
      {
        title: "Practice Makes Permanent",
        body: `Practice on a demo account until your setup feels completely natural. You should be able to place orders, set stop losses, and manage positions without hesitation. The mechanical aspects of trading should be automatic before you add the psychological pressure of real money.\n\nSet a clear milestone for transitioning to live trading: for example, "I will go live after 3 months of demo trading with a positive expectancy over 50+ trades." Having a concrete, measurable milestone prevents premature live trading and the costly mistakes that come with it.`,
      },
    ],
    keyPoints: [
      "Keep your charts clean — less is more",
      "Match your timeframe to your lifestyle and trading style",
      "Set price alerts instead of watching screens all day",
      "Practice on a demo account until your setup feels natural",
      "Document your setup process for consistency",
    ],
  },
  {
    id: 7,
    masterId: 4,
    track: "core",
    slug: "risk-management",
    title: "Risk Management Essentials",
    subtitle: "The 12% Rule and protecting your capital",
    tag: "Intermediate",
    videoUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/module07_risk_management_988b9a0a.mp4",
    pages: [
      {
        title: "Why Risk Management Is Everything",
        body: `Risk management is the single most important skill in trading. Without it, even the best strategy will eventually blow your account. With it, you can survive losing streaks and live to trade another day.\n\nMost traders who fail don't fail because of a bad strategy — they fail because of poor risk management. They risk too much on a single trade, don't use stop losses, or let emotions override their rules. Mastering risk management is the foundation upon which all profitable trading is built.`,
      },
      {
        title: "The 1-2% Rule",
        body: `The foundation of risk management is position sizing. Never risk more than 1-2% of your trading account on a single trade. This is the golden rule.\n\nIf you have a $10,000 account and risk 1% per trade, you can lose 50 consecutive trades before losing half your account. That gives you enormous room to learn and improve. If you risk 10% per trade, just 10 consecutive losses wipe out your account. The math is unforgiving — protect your capital above all else.`,
      },
      {
        title: "The 12% Portfolio Rule",
        body: `The 12% Rule is a portfolio-level risk management framework. It states that your total open risk across all positions should never exceed 12% of your account at any time.\n\nThis prevents catastrophic losses from correlated positions all moving against you simultaneously. For example, if you have 6 open trades each risking 2%, your total exposure is 12%. If a major news event hits and all 6 trades move against you, you lose 12% — painful but survivable. Without this rule, uncapped exposure can wipe an account in minutes.`,
      },
      {
        title: "Stop Losses & Position Sizing",
        body: `Stop losses are non-negotiable. Every trade must have a stop loss placed before you enter. Your stop loss should be placed at a logical level — beyond a key support/resistance level, not just at a round number.\n\nNever move your stop loss further away from your entry to avoid being stopped out. This is one of the most destructive habits in trading. Position sizing formula: Risk Amount = Account Size × Risk %. Position Size = Risk Amount ÷ (Entry Price - Stop Loss Price). Use a calculator every time — never estimate.`,
      },
      {
        title: "Risk-Reward Ratio",
        body: `Risk-reward ratio is how you stay profitable even when you're wrong more than you're right. If you aim for a minimum 1:2 risk-reward ratio, you only need to be right 34% of the time to be profitable. Most professional traders target 1:3 or better.\n\nExample: If you risk $100 per trade and target $200, you need to win just 1 out of 3 trades to break even. Win 2 out of 3 and you're highly profitable. This asymmetry is the mathematical foundation of profitable trading.`,
      },
      {
        title: "Drawdown Management",
        body: `Drawdown management is about protecting your psychology as much as your capital. If you lose 3 trades in a row, reduce your position size by 50%. If you lose 5 in a row, stop trading and review your process.\n\nA losing streak is information — it tells you something has changed, either in the market or in your execution. Don't try to "trade your way out" of a drawdown by increasing size. That's how small drawdowns become account-ending events. Step back, review, and return with clarity.`,
      },
      {
        title: "Building Your Risk Framework",
        body: `Your personal risk framework should be written down and treated as law. It should specify: maximum risk per trade (%), maximum total portfolio risk (%), maximum daily loss limit, what to do after 3 consecutive losses, and when to reduce position size.\n\nOnce written, your risk framework is non-negotiable. No trade, no matter how "certain" it seems, is worth violating your risk rules. The market will always provide another opportunity. Your capital, once lost, takes time to recover. Protect it with the same ferocity you would protect any other valuable asset.`,
      },
      {
        title: "Risk Management in Practice",
        body: `Let's put it all together with a practical example. Account size: $5,000. Risk per trade: 1% = $50. You identify a trade on EUR/USD with entry at 1.0850 and stop loss at 1.0800 (50 pip stop). Position size = $50 ÷ 0.0050 = $10,000 notional = 0.1 lots.\n\nWith a 1:2 risk-reward, your target is 1.0950 (100 pips). If the trade wins, you make $100. If it loses, you lose $50. Over 100 trades with a 40% win rate: 40 wins × $100 = $4,000 profit. 60 losses × $50 = $3,000 loss. Net: +$1,000. This is the power of disciplined risk management.`,
      },
    ],
    keyPoints: [
      "Never risk more than 1-2% per trade",
      "Total open risk should not exceed 12% of account (The 12% Rule)",
      "Always set a stop loss before entering a trade",
      "Target minimum 1:2 risk-reward ratio",
      "Reduce size after consecutive losses",
    ],
  },
  {
    id: 28,
    masterId: 5,
    track: "core",
    slug: "strategy-foundations",
    title: "Strategy Foundations",
    subtitle: "Building a lean, repeatable system you can actually execute",
    tag: "Intermediate",
    pages: [
      {
        title: "The Power of Simplicity",
        body: `World-class traders do not rely on cluttered charts or flashy indicators. They master a small number of high-quality setups, repeat them with discipline, and let compounding do the heavy lifting.\n\nComplexity is usually a mask for insecurity. When you are unsure of your edge, the temptation is to add another indicator, another filter, another confirmation. Real edge comes from clarity, not complication. A strategy you can describe in five bullet points is a strategy you can actually follow at 7am on a Monday when the market is moving against you.`,
      },
      {
        title: "Market Structure: Support & Resistance",
        body: `Market structure is the skeleton of your system. No edge exists without it.\n\nSupport is a zone where buying pressure absorbs selling, often confirmed by rejection candles or a spike in volume. Resistance is the inverse, where sellers defend higher prices. The critical word is zone. Beginners draw lines; professionals draw areas, because price rarely respects a level to the pip.\n\nPlot your zones on the higher timeframe first, then drop down to execute. A zone that is visible on the 4H carries more weight than one you found on the 5-minute chart.`,
      },
      {
        title: "Reading Trend Conditions",
        body: `Three conditions cover almost everything the market does:\n\nUptrend — higher highs and higher lows. Look for pullback entries in the direction of the move.\n\nDowntrend — lower highs and lower lows. Look for rallies to sell into.\n\nRange — horizontal chop with no directional bias. This is where most accounts bleed out, because every breakout is a fakeout and every reversal is noise.\n\nNo trend, no trade. Staying out during chop is an active decision, not a failure to find a setup.`,
      },
      {
        title: "Breakout Entries",
        body: `A breakout entry is taken when price cleanly breaks a key zone and holds beyond it.\n\nYour checklist before taking one:\n\n1. The candle closes beyond the zone. A wick through it is not a break.\n2. Volume confirms the move. A breakout on thin volume is a trap waiting to spring.\n3. Price retests the broken zone and rejects from it. This is the highest-probability entry of the three conditions, and the one most traders are too impatient to wait for.\n\nEntering on the initial break rather than the retest is the single most common way traders turn a good setup into a loss.`,
      },
      {
        title: "Reversal Entries",
        body: `A reversal entry is taken when structure shifts and offers a counter-trend edge. Double tops and bottoms, engulfing candles, and pin bars at a well-tested zone are the classic signals.\n\nReversals are harder than breakouts and should carry stricter conditions. Only take them when you have trend confluence on the higher timeframe and a clean pattern at a level that has already been respected at least twice.\n\nIf you find yourself taking reversal trades because you missed the trend move, that is not a strategy. That is frustration wearing a strategy costume.`,
      },
      {
        title: "Your 5-Point Strategy Checklist",
        body: `Build a three to five point checklist that every trade must pass before you enter. Keep it short enough to hold in your head.\n\nA working example:\n\n1. Is price at a clean support or resistance zone?\n2. Is the trend clear on the higher timeframe?\n3. Are entry, stop loss and take profit defined before I click?\n4. Is the risk-reward at least 1:2?\n5. Is this trade triggered by my plan, or by how I feel right now?\n\nWrite yours down. A checklist you keep in your head is a checklist you will quietly edit under pressure.`,
      },
    ],
    keyPoints: [
      "Master a few setups rather than collecting many",
      "Draw support and resistance as zones, not lines",
      "No trend means no trade — chop is where accounts bleed",
      "Wait for the retest rather than chasing the break",
      "Reversal entries need stricter conditions than breakouts",
      "A written checklist cannot be edited under pressure",
    ],
  },
  {
    id: 6,
    masterId: 6,
    track: "core",
    slug: "strategy-filters",
    title: "Strategy Filters & Market Conditions",
    subtitle: "Reading the market environment before every trade",
    tag: "Intermediate",
    pages: [
      {
        title: "Reading Market Conditions",
        body: `Not all market conditions are created equal. One of the most important skills a trader can develop is the ability to identify when the market is favorable for their strategy and when to stay on the sidelines.\n\nMarket conditions generally fall into three categories: trending markets, ranging markets, and volatile/news-driven markets. Each requires a different approach, and applying the wrong strategy to the wrong condition is one of the most common causes of trading losses.`,
      },
      {
        title: "Trending vs. Ranging Markets",
        body: `In a trending market, price makes consistent higher highs and higher lows (uptrend) or lower highs and lower lows (downtrend). Trend-following strategies work best here. You want to trade in the direction of the trend and avoid counter-trend trades.\n\nIn a ranging market, price bounces between defined support and resistance levels. Mean-reversion strategies work best. You buy near support and sell near resistance. The key is identifying clear, well-tested levels. Trying to apply a trend-following strategy in a ranging market is a recipe for repeated stop-outs.`,
      },
      {
        title: "Strategy Filters",
        body: `Strategy filters help you avoid low-quality setups. Before entering any trade, run through your filter checklist: Is the trend clear? Is the risk-reward favorable (minimum 1:2)? Is there a catalyst or news event that could invalidate my setup? Am I trading at a key level or in the middle of nowhere?\n\nFilters are not about finding reasons not to trade — they're about ensuring every trade you take has the highest possible probability of success. A trader who takes 3 high-quality trades per week will consistently outperform one who takes 20 mediocre trades.`,
      },
      {
        title: "Market Session Awareness",
        body: `Market session awareness is crucial for CFD traders. The forex and CFD markets operate 24 hours a day, but not all hours are equal.\n\nThe London session (8am–5pm GMT) and New York session (1pm–10pm GMT) overlap for 4 hours (1pm–5pm GMT) and produce the highest volume and volatility. This overlap is the prime trading window for most CFD instruments. The Asian session (midnight–9am GMT) is generally quieter and better suited for range-based strategies.`,
      },
      {
        title: "The Pre-Trade Checklist",
        body: `A pre-trade checklist is your final quality filter before clicking the button. Every professional trader has one. It takes 60 seconds and prevents costly impulsive trades.\n\nYour checklist should include: Is this setup in my trading plan? Is the market condition right for my strategy? Is the risk-reward at least 1:2? Have I placed my stop loss at a logical level? Is there any high-impact news in the next 30 minutes? Am I in the right emotional state to trade? If any answer is "no," you don't take the trade.`,
      },
      {
        title: "When to Stay Out",
        body: `Knowing when NOT to trade is as important as knowing when to trade. Some of the best trading decisions are the ones you don't make.\n\nStay out of the market when: there's a major news event in the next hour, the market is in a choppy, directionless state, you've already hit your daily loss limit, you're feeling emotional (angry, overconfident, or fearful), or the setup doesn't clearly meet all your criteria. Cash is a position. Patience is a strategy. The market will always provide another opportunity.`,
      },
    ],
    keyPoints: [
      "Identify market condition before applying any strategy",
      "Trend-following in trending markets, mean-reversion in ranges",
      "Use a pre-trade checklist to filter out low-quality setups",
      "Trade during high-volume sessions for better execution",
      "When in doubt, stay out",
    ],
  },
  {
    id: 29,
    masterId: 7,
    track: "core",
    slug: "trade-management",
    title: "Trade Management & Risk Tools",
    subtitle: "What you do after entry decides the outcome",
    tag: "Intermediate",
    pages: [
      {
        title: "Why Trade Management Matters",
        body: `Most traders obsess over entries. But it is how you manage risk after entering that defines long-term profitability.\n\nA solid entry with poor management gives back the edge you worked for. An average entry with great management survives, and survival is what lets a small edge compound into a real return.\n\nThis module covers the tools that sit between clicking buy and booking the result.`,
      },
      {
        title: "Your Core Risk Tools",
        body: `Four tools do most of the work:\n\nStop loss — your maximum risk on the trade. Non-negotiable, placed where your idea is invalidated rather than where the loss becomes uncomfortable.\n\nTake profit — the level that locks in the gain. Set with logic, at structure, not at a round number that feels satisfying.\n\nRisk-reward ratio — aim for 1:2 or better. At 1:2 you only need a 34% win rate to break even.\n\nPosition sizing — adjust lot size to fit your stop distance and your percentage risk. Size the trade to the stop, never the stop to the trade.\n\nWorked example: risking 20 dollars with a 20 pip stop means 0.10 lots, where one pip equals one dollar.`,
      },
      {
        title: "Moving to Breakeven",
        body: `When price moves roughly 1:1 in your favour, you can move your stop to your entry price. The trade is now risk-free.\n\nThe benefit is obvious: you have removed the possibility of a loss. The cost is less obvious. Moving to breakeven too early gets you stopped out of trades that would have run, because normal retracement now takes you out at zero instead of letting the move develop.\n\nUse it when volatility is high or when you are trading a setup you do not fully trust. Do not use it reflexively on every trade — a portfolio of breakeven exits is how a profitable system produces a flat month.`,
      },
      {
        title: "Trailing Stops",
        body: `A trailing stop moves your stop loss progressively as price advances, typically below each new higher low in an uptrend.\n\nThis protects accumulated profit while keeping you in the trend. It works best in strong momentum conditions where price is making clean, sustained moves.\n\nIt works badly in choppy conditions, where every minor pullback drags you out. Match the tool to the market condition, not to your mood.`,
      },
      {
        title: "Partial Take Profits",
        body: `Scaling out lets you reduce risk while staying in the trade.\n\nA common structure: close 50% of the position at 1:1, move the stop to breakeven, and let the remaining half run to 1:2 or trail it.\n\nThis balances confidence and caution. You bank something on every winner, which is psychologically easier to sustain, while keeping exposure to the occasional trade that runs much further than expected.\n\nThe trade-off is real: partials reduce your average win. If your edge depends on a small number of large winners, scaling out will quietly erode it. Backtest it before adopting it.`,
      },
      {
        title: "Journaling Every Trade",
        body: `Your journal is a performance mirror, not a logbook.\n\nRecord for every trade: the setup and a chart screenshot, your entry, stop and target, the result, and — the part most people skip — your emotional state. Were you clear or hesitant? Confident or reaching?\n\nThen the two questions that matter: what would you repeat, and what would you change?\n\nJournaling is compound interest for your mindset. The trades themselves teach you very little. The review is where the learning happens.`,
      },
    ],
    keyPoints: [
      "Management after entry matters more than entry precision",
      "Size the trade to fit the stop, never the reverse",
      "Breakeven removes risk but can cut winners short",
      "Trailing stops suit momentum, not chop",
      "Partials reduce variance but also reduce average win",
      "Journal emotional state alongside the numbers",
    ],
  },
  {
    id: 8,
    masterId: 8,
    track: "core",
    slug: "psychology-and-prop-firms",
    title: "Psychology & Prop Firms",
    subtitle: "The trader's mindset and funded account pathways",
    tag: "Intermediate",
    pages: [
      {
        title: "Trading Is 80% Psychology",
        body: `Trading is 80% psychology and 20% strategy. You can have the best system in the world, but if you can't control your emotions, you will fail. This module covers the mental game of trading and how to develop the psychological resilience required for long-term success.`,
      },
      {
        title: "Fear and Greed",
        body: `The two most destructive emotions in trading are fear and greed. Fear causes you to cut winners too early, miss valid setups, and freeze when you should act. Greed causes you to hold losers too long, overtrade, and take excessive risk.\n\nRecognizing these emotions in real-time is the first step to controlling them. When you feel the urge to exit a winning trade early, ask yourself: "Is this my plan, or is this fear?" When you feel the urge to add to a losing position, ask: "Is this my plan, or is this greed?"`,
      },
      {
        title: "Discipline and Process",
        body: `Discipline is doing what your trading plan says, even when it feels wrong. The market will constantly test your conviction. Prices will move against you right after you enter. You'll miss trades that would have been winners. The trader who follows their plan consistently will outperform the trader who trades on feelings every time.\n\nDevelop a pre-trading ritual that puts you in the right mental state. Many professional traders meditate, exercise, or review their trading plan before each session to ensure they're operating from a place of clarity rather than emotion.`,
      },
      {
        title: "What Are Prop Firms?",
        body: `Prop firms (proprietary trading firms) offer a pathway to trading with significant capital without risking your own money. Firms like FTMO, The Funded Trader, and MyForexFunds provide traders with accounts ranging from $10,000 to $200,000+ after passing an evaluation challenge.\n\nThe evaluation typically involves hitting a profit target (usually 8-10%) while staying within daily and maximum drawdown limits. If you pass, you receive a funded account and keep 70-90% of the profits you generate. This is one of the most exciting opportunities available to retail traders today.`,
      },
      {
        title: "Passing a Prop Firm Challenge",
        body: `Prop firm trading requires exceptional discipline because the rules are strict. One emotional trade that violates the drawdown rules can cost you the entire funded account.\n\nKey rules in most challenges: daily drawdown limit (typically 5%), maximum drawdown (typically 10%), minimum trading days, and profit target (typically 8-10%). The traders who pass consistently are those who treat the challenge exactly like a live account — following their plan, managing risk precisely, and never chasing losses.`,
      },
      {
        title: "Building Mental Resilience",
        body: `Mental resilience is a skill that can be developed, not a trait you're born with. Practical tools include: keeping a trading journal that records your emotional state alongside your trades, meditation (even 10 minutes daily has measurable impact on decision-making), physical exercise to manage stress hormones, and having a clear "stop trading" trigger for bad days.\n\nThe most resilient traders have a strong identity that is separate from their trading results. A losing day doesn't make you a bad trader — it's just data. Process it, learn from it, and come back tomorrow with the same discipline.`,
      },
      {
        title: "The Funded Trader Pathway",
        body: `The funded trader pathway is a realistic goal for any serious trader. Here's the roadmap: First, master your strategy on a demo account. Second, prove consistency on a small live account ($500-$1,000). Third, attempt a prop firm challenge with a firm that matches your trading style. Fourth, receive funding and scale your profits.\n\nMany traders earn $5,000-$20,000+ per month from funded accounts once they've developed their skills. The key is patience — rushing to a prop firm challenge before you're ready is expensive. Build your skills first, then leverage the capital.`,
      },
    ],
    keyPoints: [
      "Trading is 80% psychology — master your emotions first",
      "Follow your trading plan even when it feels uncomfortable",
      "Prop firms let you trade large capital without personal risk",
      "FTMO, The Funded Trader, and similar firms are industry leaders",
      "Strict discipline is required to pass and maintain funded accounts",
    ],
  },
  {
    id: 9,
    masterId: 9,
    track: "core",
    slug: "backtesting-and-journaling",
    title: "Backtesting & Journaling",
    subtitle: "Validating your edge and tracking your growth",
    tag: "Intermediate",
    pages: [
      {
        title: "Why Backtesting Matters",
        body: `Before risking real money on any strategy, you must prove it has a statistical edge through backtesting. Backtesting is the process of applying your trading rules to historical price data to see how the strategy would have performed.\n\nWithout backtesting, you're essentially gambling. With it, you have evidence-based confidence in your approach. The goal is to find a strategy with a positive expectancy — one that makes money over a large sample of trades, even if individual trades are unpredictable.`,
      },
      {
        title: "How to Backtest Manually",
        body: `Manual backtesting involves going through historical charts bar by bar and recording every trade your strategy would have taken. While time-consuming, this process builds deep familiarity with your strategy and helps you develop pattern recognition.\n\nUse TradingView's bar replay feature to simulate real-time trading on historical data. Set your chart to your trading timeframe, go back 6-12 months, and work forward bar by bar. Every time your entry criteria are met, record the trade as if you had taken it live.`,
      },
      {
        title: "Recording Your Backtest Data",
        body: `When backtesting, record every trade: entry price, stop loss, take profit, outcome (win/loss), risk-reward ratio, and any notes about the setup quality. After 100+ trades, calculate your win rate, average risk-reward, and expectancy.\n\nExpectancy formula: Expectancy = (Win Rate × Average Win) - (Loss Rate × Average Loss). A positive expectancy means your strategy makes money over time. A negative expectancy means it loses money, regardless of how good individual trades feel.`,
      },
      {
        title: "The Trading Journal",
        body: `A trading journal is your most valuable tool for improvement. Every professional trader keeps a journal. It should record not just the numbers, but your emotional state, your reasoning for entering, and your post-trade review.\n\nFor each trade, record: date and time, instrument, direction (long/short), entry price, stop loss, take profit, outcome, risk-reward achieved, emotional state before/during/after, and one lesson learned. This data becomes the raw material for your continuous improvement.`,
      },
      {
        title: "Weekly Journal Reviews",
        body: `Review your journal weekly. Look for patterns: Are you losing money at specific times of day? On specific instruments? After a certain number of consecutive wins? These patterns reveal your weaknesses and guide your improvement.\n\nWeekly review questions: What was my win rate this week? Did I follow my plan on every trade? Were there any emotional trades? What was my best trade and why? What was my worst trade and why? What is my one focus area for next week?`,
      },
      {
        title: "The Pre-Trade Checklist",
        body: `The Pre-Trade Checklist is your quality filter. Before every trade, run through: Is this setup aligned with my strategy? Is the risk-reward at least 1:2? Have I placed my stop loss? Am I trading because of a valid signal or because I'm bored/emotional? Is there any high-impact news in the next 30 minutes?\n\nThe checklist takes 60 seconds and can save you from costly impulsive trades. Print it out and keep it next to your trading station. No trade gets taken without completing the checklist. This single habit can dramatically improve your trading results.`,
      },
    ],
    keyPoints: [
      "Backtest any strategy over 100+ trades before going live",
      "Calculate expectancy to confirm your strategy has a positive edge",
      "Keep a detailed trading journal — numbers AND emotions",
      "Review your journal weekly to identify patterns",
      "Use a pre-trade checklist to filter out low-quality setups",
    ],
  },
  {
    id: 10,
    masterId: 10,
    track: "core",
    slug: "trading-routine",
    title: "Building Your Trading Routine",
    subtitle: "Structure that creates consistent performance",
    tag: "Intermediate",
    pages: [
      {
        title: "Why Routine Matters",
        body: `A winning strategy is only as good as the routine that executes it. Professional traders don't just trade — they follow a structured daily routine that prepares them mentally, keeps them informed, and ensures they're making decisions from a place of clarity rather than reaction.\n\nWithout a routine, trading becomes reactive and emotional. With a routine, it becomes systematic and disciplined. The goal is to make good decision-making automatic, not effortful.`,
      },
      {
        title: "The Morning Routine",
        body: `Your morning routine sets the tone for the entire trading day. Start with a market overview: check major economic news releases scheduled for the day, review overnight price action on your key instruments, and identify the key levels you'll be watching.\n\nThe pre-market analysis session (30-60 minutes before your trading session begins) is where you do your real work. Mark up your charts, identify potential setups, set price alerts, and write down your trading plan for the day. This prevents reactive, impulsive trading during the session.`,
      },
      {
        title: "During the Session",
        body: `During the trading session, your job is execution, not analysis. If a setup meets your criteria, you take it. If it doesn't, you wait. Avoid the temptation to "force" trades when the market isn't giving you clear signals.\n\nStay away from social media and trading forums during the session — other people's opinions will cloud your judgment. Trust your analysis, follow your plan, and execute with precision. The session is not the time for second-guessing.`,
      },
      {
        title: "Post-Market Review",
        body: `The post-market review is where growth happens. After the session, review every trade you took and every setup you missed. Update your journal. Ask yourself: Did I follow my plan? What could I have done better? What did I do well?\n\nThis review process, done consistently, is what separates improving traders from stagnating ones. Most traders skip the review because it's uncomfortable to confront mistakes. The traders who embrace this discomfort improve the fastest.`,
      },
      {
        title: "Weekly Reviews & Planning",
        body: `Weekly reviews are equally important. Every weekend, review your week's performance, update your statistics, and set your focus areas for the coming week.\n\nYour weekly review should cover: total trades taken, win rate, total P&L, adherence to your trading plan (%), biggest lesson of the week, and one specific improvement focus for next week. This structured approach to improvement compounds over time — traders who do weekly reviews consistently outperform those who don't.`,
      },
    ],
    keyPoints: [
      "Follow a structured pre-market routine every day",
      "Do your analysis before the session, not during it",
      "During the session: execute your plan, don't create a new one",
      "Post-market review is where real improvement happens",
      "Weekly reviews keep you accountable and progressing",
    ],
  },
  {
    id: 30,
    masterId: 10.1,
    track: "core",
    slug: "clear-framework",
    title: "The C.L.E.A.R. Trading Framework",
    subtitle: "A repeatable, rules-based process for every trade",
    tag: "Intermediate",
    pages: [
      {
        title: "What Is the C.L.E.A.R. Framework?",
        body: `You do not need complexity. You need clarity.\n\nThe C.L.E.A.R. Framework distils the trading process into five pillars that every trade must pass through. It is not a strategy in itself — it is the structure that turns whatever strategy you use into something repeatable.\n\nC — Confluence\nL — Level\nE — Entry Trigger\nA — Assessment of Risk\nR — Reward\n\nWork through them in order. If a trade fails at any pillar, there is no trade.`,
      },
      {
        title: "C — Confluence",
        body: `Confluence means multiple independent factors pointing the same way.\n\nTrend direction on the higher timeframe. A well-tested zone. A confirmation signal. When two or three align, probability shifts in your favour.\n\nOne reason to enter is a guess. Three reasons is a setup.\n\nThe discipline here is honesty about what counts as a reason. Drawing four indicators that all measure momentum is not confluence — it is the same reason counted four times.`,
      },
      {
        title: "L — Level",
        body: `Only trade from meaningful price levels.\n\nSupport, resistance, a clean breakout zone, or an area where price has previously shown genuine interest. If you cannot point to the level on a higher timeframe chart, it is not a level.\n\nThis single filter removes most bad trades. Entries taken in the middle of a range, with no structure nearby, have no natural stop placement and no logical target. You are guessing, and the market charges for guesses.`,
      },
      {
        title: "E — Entry Trigger",
        body: `A level tells you where. A trigger tells you when.\n\nUse a clear technical trigger: a candle pattern such as an engulfing or pin bar, a break and retest, or a volume spike confirming the move.\n\nNo guessing, and no anticipating. Price arriving at your level is not a trigger. Price arriving at your level and then doing something is a trigger.\n\nThis is where impatience does the most damage. The wait between arrival and confirmation is short, uncomfortable, and where most of your edge lives.`,
      },
      {
        title: "A — Assessment of Risk",
        body: `Before you enter, three numbers must already exist: your stop loss, your position size, and your percentage risk.\n\nNot after entry. Not once you see how it goes. Before.\n\nThe stop goes where your idea is invalidated. Position size is calculated from that stop distance and your risk percentage — typically 1 to 2% of the account.\n\nIf you cannot state all three out loud before clicking, you are not taking a trade. You are taking a position and hoping.`,
      },
      {
        title: "R — Reward",
        body: `Target a minimum of 1:2 reward to risk.\n\nSet your take profit with logic, not hope. It should sit at a structural level price can realistically reach, not at the number that would make the month look good.\n\nAt 1:2, a 34% win rate breaks even. At 1:3, you can be wrong twice as often as you are right and still grow the account. This is why reward-to-risk matters more than win rate, and why chasing a high win rate with tight targets and wide stops is the most reliable way to lose slowly.`,
      },
      {
        title: "Why It Works",
        body: `Most traders obsess over indicators or entries and ignore the full process. C.L.E.A.R. works because it balances technical strategy with disciplined execution.\n\nRun through it honestly and there is no second-guessing your entries, no hoping instead of planning, and no revenge trading — because a revenge trade cannot pass the A pillar.\n\nThe framework does not make you right more often. It makes you consistent, and consistency is what lets you find out whether your edge is real.\n\nYou learn to trade like a risk manager rather than a gambler.`,
      },
    ],
    keyPoints: [
      "Five pillars: Confluence, Level, Entry Trigger, Assessment of Risk, Reward",
      "Failing any pillar means no trade",
      "Confluence must be independent reasons, not the same reason repeated",
      "Arrival at a level is not a trigger — confirmation is",
      "Stop, size and risk percentage exist before entry, never after",
      "Reward-to-risk matters more than win rate",
    ],
  },
  {
    id: 31,
    masterId: 10.2,
    track: "core",
    slug: "build-your-own-strategy",
    title: "Build Your Own Trading Strategy",
    subtitle: "The five-part builder and your strategy worksheet",
    tag: "Intermediate",
    pages: [
      {
        title: "Why Build Rather Than Copy",
        body: `Great traders do not follow strategies. They build them.\n\nMost traders either copy a setup from a video without understanding why it works, or jump between systems every time they hit a losing run. Both fail for the same reason: a strategy you did not build is a strategy you cannot troubleshoot.\n\nThis module walks through a five-part model for constructing something simple, testable, and matched to your psychology, your risk tolerance and your actual schedule.`,
      },
      {
        title: "Step 1 — Market Condition",
        body: `What type of market do you trade best?\n\nTrending — higher highs and higher lows, or the inverse.\nRanging — horizontal support and resistance.\nVolatile — wide candles, unpredictable moves.\nNews-driven — high-impact sessions and scheduled releases.\n\nBe honest rather than aspirational. Most traders perform well in one or two of these and lose money in the others. Knowing which is which is worth more than any indicator.`,
      },
      {
        title: "Step 2 — Setup Type",
        body: `What event are you actually waiting for?\n\nBreakout, retest, reversal, trend continuation, or liquidity sweep.\n\nPick one or two. A strategy that trades all five is not a strategy — it is a justification for taking whatever appears.\n\nThe narrower your setup definition, the easier it is to backtest, and the faster you will find out whether it has an edge.`,
      },
      {
        title: "Step 3 — Entry Trigger",
        body: `What specifically confirms the setup and puts you in?\n\nA candle pattern such as an engulfing or pin bar. A break of structure. A retest and rejection. Volume confirmation. A trendline touch.\n\nWrite your trigger as a sentence someone else could follow without asking you a question. If your rule needs interpretation, it will be interpreted generously on the days you want to trade and strictly on the days you do not.`,
      },
      {
        title: "Step 4 — Risk Model",
        body: `How do you size and protect every position?\n\nOptions include a fixed percentage per trade, an R-multiple system, an ATR-based stop, dynamic lot sizing from stop distance, or compliance with prop firm rules.\n\nDefine two things precisely: how you set your stop loss, and how you calculate position size from it.\n\nThis is the part of the strategy that determines whether you survive a losing streak. Every other component determines how well you do once you have survived it.`,
      },
      {
        title: "Step 5 — Exit Logic",
        body: `Where do you take profit or get out?\n\nA fixed 1:2 target. A trailing stop. Partial at 1R with the remainder to a level. A level-based or fixed-pip target.\n\nWrite the rule down before you need it. Exit decisions made live, with money on the screen, are made by a different and considerably worse version of you.`,
      },
      {
        title: "Optional Filters & Limits",
        body: `These are not required, but they are where most of the improvement comes from once the core strategy works.\n\nSession filter — only trade London, New York, or the overlap. Avoid low-liquidity periods.\n\nMaximum trades per day — one, two, or three. A hard cap prevents boredom trading.\n\nMarket types to avoid — tight consolidation, extreme news events, high volatility outside structure.\n\nMaximum loss limits — a daily cap, a weekly cap, and a pause rule that stops you after a set number of consecutive losses.`,
      },
      {
        title: "Your Strategy Worksheet",
        body: `Write your answers out in full. Not in your head — on paper or in a document you can return to.\n\n1. Market condition I trade:\n2. Setup type I wait for:\n3. My exact entry trigger:\n4. How I set my stop loss:\n5. How I calculate position size:\n6. My exit rule:\n7. Session filter:\n8. Maximum trades per day:\n9. Maximum daily loss:\n10. My pause rule:\n\nThis document is your strategy. Everything else is commentary. Review it monthly and change it only with evidence from your journal, never after a single bad trade.`,
      },
    ],
    keyPoints: [
      "A strategy you did not build is one you cannot troubleshoot",
      "Be honest about which market conditions actually suit you",
      "Narrow setup definitions are easier to test and validate",
      "Write triggers so another person could follow them",
      "The risk model determines survival; everything else determines returns",
      "Change the strategy on evidence, not after one bad trade",
    ],
  },
  {
    id: 11,
    masterId: 11,
    track: "core",
    slug: "live-trade-examples",
    title: "Live Trade Examples",
    subtitle: "Real setups, real decisions, real outcomes",
    tag: "Intermediate",
    pages: [
      {
        title: "Theory Meets Practice",
        body: `Theory without application is incomplete. In this module, we walk through real trade examples taken from live markets, demonstrating how the concepts from previous modules come together in actual trading decisions.\n\nEach trade example follows the same structure: market context, setup identification, entry criteria, risk management, and outcome with lessons learned.`,
      },
      {
        title: "Trade Example 1 — EUR/USD Long",
        body: `Market Context: The daily chart showed a clear uptrend with price pulling back to a key support level at a previous resistance-turned-support zone.\n\nSetup: The 4-hour chart confirmed a bullish engulfing candle at this level. Entry was taken at the open of the next candle, stop loss placed below the swing low, target at the previous high.\n\nOutcome: 1:3 risk-reward achieved. The trade ran cleanly to target over 3 days with no significant pullback against the position.`,
      },
      {
        title: "Trade Example 2 — Gold Short",
        body: `Market Context: Gold had been in a strong uptrend but showed signs of exhaustion at a key psychological resistance level ($2,000).\n\nSetup: A bearish pin bar formed on the daily chart at this level. Entry on the break of the pin bar low, stop above the pin bar high, target at the next major support level.\n\nOutcome: Stopped out for a 1R loss — a reminder that even high-quality setups fail. The key lesson: the loss was expected and planned for. It didn't affect the next trade.`,
      },
      {
        title: "Trade Example 3 — GBP/JPY Swing",
        body: `Market Context: GBP/JPY had formed a clear range on the 4-hour chart between 185.00 (resistance) and 182.50 (support). Price was approaching the support zone.\n\nSetup: A bullish pin bar formed at support with RSI showing oversold conditions. Entry at the close of the pin bar, stop below the support zone, target at resistance.\n\nOutcome: 1:2.5 risk-reward achieved. Price bounced cleanly from support and reached the target within 48 hours.`,
      },
      {
        title: "Trade Example 4 — S&P 500 Index",
        body: `Market Context: The S&P 500 was in a strong uptrend on the daily chart. A pullback to the 20 EMA had occurred, which had acted as dynamic support throughout the trend.\n\nSetup: A bullish inside bar formed at the 20 EMA on the daily chart. Entry above the inside bar high, stop below the inside bar low, target at the previous high.\n\nOutcome: The trade moved in favor immediately, hitting the 1:2 target within 5 days. This is a textbook trend continuation setup.`,
      },
      {
        title: "Trade Example 5 — Crude Oil",
        body: `Market Context: Crude oil had been in a downtrend. A counter-trend rally brought price back to a key resistance zone that had previously been strong support.\n\nSetup: A bearish engulfing candle formed at this resistance zone. Short entry at the close of the engulfing candle, stop above the zone, target at the recent swing low.\n\nOutcome: Partial profit taken at 1:1, stop moved to breakeven. The remaining position ran to 1:3. This demonstrates the value of scaling out of winning trades.`,
      },
      {
        title: "Key Lessons from Live Trading",
        body: `The key lesson from studying live trades is that the quality of your decision-making process matters more than the outcome of any single trade. A well-executed trade that loses money is still a good trade. A poorly executed trade that wins is still a bad trade.\n\nOver a large sample of trades, good process produces good results. Focus on executing your plan perfectly on every trade, and the statistics will take care of themselves. Document your own live trades using the same framework shown in these examples.`,
      },
      {
        title: "Building Your Trade Library",
        body: `Start building your own library of trade examples. Screenshot every trade you take — before entry, during the trade, and after exit. Add notes explaining your reasoning at each stage.\n\nOver time, this library becomes an invaluable resource. You'll be able to see patterns in your best trades (what conditions produce your highest win rate?) and your worst trades (what conditions should you avoid?). This is the data-driven approach to continuous improvement.`,
      },
    ],
    keyPoints: [
      "Study real trades to see how theory applies in practice",
      "Every trade should have a clear context, entry, stop, and target",
      "High-quality setups still fail — focus on process, not outcome",
      "Learn as much from losing trades as winning ones",
      "Document your own live trades using the same framework",
    ],
  },
  {
    id: 12,
    masterId: 12,
    track: "core",
    slug: "trading-plan",
    title: "Build Your Trading Plan",
    subtitle: "Your personal blueprint for consistent trading",
    tag: "Intermediate",
    pages: [
      {
        title: "Why You Need a Trading Plan",
        body: `A goal without a plan is just a wish. Your trading plan is the document that transforms your trading from gambling into a professional business. It defines who you are as a trader, what you trade, when you trade, and how you manage risk.\n\nWithout a trading plan, every decision is made in the moment under emotional pressure. With a plan, you've already made the hard decisions in advance — when you're calm, rational, and thinking clearly.`,
      },
      {
        title: "What Your Plan Should Cover",
        body: `Your trading plan should cover: your trading style (day trader, swing trader, position trader), the markets you trade (forex, indices, commodities, stocks), your timeframes, your strategy rules (exact entry and exit criteria), your risk management rules (position sizing, maximum daily loss, maximum drawdown), and your performance review process.\n\nEvery section should be specific enough that you could hand your plan to another trader and they could follow it exactly. Vague plans produce vague results.`,
      },
      {
        title: "Writing Your Strategy Rules",
        body: `The strategy section is the heart of your plan. Write out your entry criteria in such specific terms that another trader could follow them exactly.\n\nVague rules like "buy when the trend is up" are useless. Specific rules like "enter long when price closes above the 20 EMA on the 4-hour chart, with RSI above 50, at a key support level, with a minimum 1:2 risk-reward" are actionable. The more specific your rules, the more consistently you'll execute them.`,
      },
      {
        title: "Maximum Daily Loss Rule",
        body: `Your maximum daily loss rule is critical. Define the maximum amount you're willing to lose in a single day. Once you hit that number, you stop trading for the day — no exceptions.\n\nThis prevents the catastrophic "revenge trading" spiral where one bad day turns into a blown account. A typical maximum daily loss is 3-5% of account. If you hit it, close your platform, go for a walk, and come back tomorrow. The market will still be there.`,
      },
      {
        title: "Performance Review Process",
        body: `Your trading plan should include a formal performance review process. Define when you'll review your trades (daily, weekly, monthly), what statistics you'll track, and what thresholds will trigger a strategy review.\n\nFor example: "If my win rate drops below 40% over 20 consecutive trades, I will pause live trading and review my strategy on demo." This prevents you from continuing to trade a broken approach out of stubbornness or denial.`,
      },
      {
        title: "Updating Your Plan",
        body: `Review and update your trading plan quarterly. As you gain experience, your plan will evolve. What works for a beginner may not be optimal for an intermediate trader. Your plan should grow with you.\n\nHowever, never change your plan mid-session or after a loss. Changes made in the heat of the moment are almost always emotional, not rational. Schedule your plan reviews for weekends when you're calm and can think clearly about what's working and what needs adjustment.`,
      },
    ],
    keyPoints: [
      "A trading plan transforms trading from gambling to business",
      "Write entry criteria so specific another trader could follow them",
      "Define a maximum daily loss limit and honor it absolutely",
      "Include performance review processes in your plan",
      "Review and update your plan quarterly",
    ],
  },
  {
    id: 13,
    masterId: 13,
    track: "core",
    slug: "tools-of-the-trade",
    title: "Tools of the Trade",
    subtitle: "Professional resources every serious trader needs",
    tag: "Intermediate",
    pages: [
      {
        title: "Your Professional Toolkit",
        body: `A pro is only as good as their tools. In this module, we cover the essential tools that professional CFD traders use to gain an edge, stay informed, and execute with precision.\n\nThe right tools don't make a bad trader good, but they give a good trader a significant advantage. Invest in your toolkit the same way you'd invest in any professional equipment.`,
      },
      {
        title: "TradingView — Beyond Charting",
        body: `TradingView is the centerpiece of any trader's toolkit. Beyond charting, it offers an economic calendar, news feed, screener, and the ability to write and share custom indicators using Pine Script.\n\nThe premium plans unlock additional features like multiple chart layouts and more indicators per chart. The ability to save and share chart setups is invaluable for reviewing your analysis and learning from other traders.`,
      },
      {
        title: "The Economic Calendar",
        body: `The Economic Calendar is essential for fundamental awareness. Sites like Forexfactory.com and Investing.com provide comprehensive economic calendars showing upcoming news events, their expected impact, and historical data.\n\nHigh-impact events (marked in red) can cause significant volatility and should be treated with caution. Before every trading session, check the calendar for the next 24 hours. Avoid entering new positions in the 30 minutes before and after high-impact releases.`,
      },
      {
        title: "Position Size Calculator & Correlation Tools",
        body: `A Position Size Calculator ensures you never risk more than your defined percentage per trade. You input your account size, risk percentage, entry price, and stop loss level, and it calculates the exact lot size or number of contracts to trade. Never calculate this in your head.\n\nCorrelation tools help you avoid doubling up on risk. If you're long EUR/USD and long GBP/USD simultaneously, you're essentially taking the same trade twice because these pairs are highly correlated. Understanding correlation prevents unintended overexposure.`,
      },
      {
        title: "Trading Journal Apps",
        body: `A trading journal app (Edgewonk, TraderSync, or even a simple spreadsheet) is non-negotiable for serious traders. The data you collect in your journal is the raw material for continuous improvement.\n\nThe best journal apps automatically calculate your statistics, generate equity curves, and identify patterns in your performance data. The investment in a quality journal app pays for itself many times over in improved trading decisions.`,
      },
    ],
    keyPoints: [
      "TradingView is the industry standard for charting and analysis",
      "Always check the economic calendar before trading",
      "Use a position size calculator — never calculate manually",
      "Understand correlation to avoid doubling up on risk",
      "A trading journal app makes review and analysis much easier",
    ],
  },
  {
    id: 14,
    masterId: 14,
    track: "core",
    slug: "mastering-trade-reviews",
    title: "Mastering Trade Reviews",
    subtitle: "Experience is only the best teacher if you reflect on it",
    tag: "Advanced",
    pages: [
      {
        title: "Reflected Experience",
        body: `Experience isn't the best teacher. Reflected experience is. Many traders have years of experience but make the same mistakes repeatedly because they never systematically review their performance.\n\nA trade review is not just looking at whether you won or lost. It's a deep analysis of your decision-making process, your emotional state, your adherence to your plan, and the quality of the setup.`,
      },
      {
        title: "The Trade Review Framework",
        body: `For every trade, ask: Was this setup in my trading plan? Did I follow my entry rules exactly? Was my stop loss placed at a logical level? Did I move my stop loss (and why)? Did I exit according to my plan or did I exit early/late due to emotion? What would I do differently?\n\nThis framework turns every trade — win or lose — into a learning opportunity. The traders who improve fastest are those who extract the most lessons from every single trade they take.`,
      },
      {
        title: "Grading Your Trades",
        body: `Grade your trades on a scale of A, B, C, D. An A trade is a perfect execution of your plan. A B trade is good but with minor deviations. A C trade is a marginal setup. A D trade is a violation of your rules.\n\nYour goal is to only take A and B trades and eliminate C and D trades entirely. Track your grade distribution over time. If your percentage of A and B trades is increasing, you're improving. If C and D trades are creeping up, something needs to change.`,
      },
      {
        title: "Monthly Performance Analysis",
        body: `Monthly performance reviews should analyze your statistics: win rate, average risk-reward, expectancy, maximum drawdown, profit factor. Compare these to your targets.\n\nIf your win rate is dropping, are you taking lower-quality setups? If your average risk-reward is shrinking, are you cutting winners too early? If your drawdown is increasing, are you violating your risk rules? The statistics tell a story — learn to read it.`,
      },
      {
        title: "Making Review a Priority",
        body: `The traders who improve fastest are those who review most diligently. Set aside dedicated time each week for trade review — treat it as seriously as the trading itself.\n\nMany professional traders spend as much time reviewing as they do trading. This might seem excessive, but the compounding effect of systematic improvement is enormous. A trader who improves 1% per week will be dramatically better in a year than one who trades without reflection.`,
      },
    ],
    keyPoints: [
      "Reflected experience beats raw experience every time",
      "Grade every trade A-D based on execution quality",
      "Ask 'what would I do differently?' after every trade",
      "Track monthly statistics and compare to your targets",
      "Dedicated review time is as important as trading time",
    ],
  },
  {
    id: 15,
    masterId: 15,
    track: "core",
    slug: "risk-psychology-advanced",
    title: "Risk Psychology (Advanced)",
    subtitle: "The mental edge that separates professionals from amateurs",
    tag: "Advanced",
    pages: [
      {
        title: "The Psychology Problem",
        body: `Most traders don't have a strategy problem. They have a psychology problem. They know what they should do, but they can't make themselves do it consistently. This module addresses the deep psychological patterns that sabotage traders.\n\nUnderstanding these patterns intellectually is the first step. But awareness alone isn't enough — you need practical tools to interrupt these patterns in real-time, when the pressure is on and emotions are running high.`,
      },
      {
        title: "Loss Aversion",
        body: `Loss aversion is the most powerful force in trading psychology. Research shows that the pain of losing $100 is psychologically twice as powerful as the pleasure of gaining $100. This causes traders to hold losing trades too long (hoping they'll come back) and cut winning trades too early (locking in the pleasure of a win before it disappears).\n\nThe antidote to loss aversion is process focus. When you're focused on executing your process correctly, individual trade outcomes become less emotionally charged. Your job is to follow your plan — not to avoid losses.`,
      },
      {
        title: "Overconfidence & The Gambler's Fallacy",
        body: `Overconfidence bias typically strikes after a winning streak. After 5 consecutive winning trades, many traders start to believe they've "figured out" the market. They increase position sizes, take lower-quality setups, and eventually give back all their gains in a single overconfident trade.\n\nThe gambler's fallacy is the belief that after a series of losses, a win is "due." In trading, each trade is independent. A losing streak does not make the next trade more likely to win. Recognizing this fallacy prevents you from doubling down after losses.`,
      },
      {
        title: "Building Emotional Resilience",
        body: `Developing emotional resilience requires deliberate practice. Meditation, journaling, and physical exercise are not soft suggestions — they are performance tools. Professional traders treat their mental health with the same seriousness as their technical skills.\n\nPractical tools: 10 minutes of meditation before each trading session, a "cooling off" rule (wait 10 minutes before taking any trade after a loss), and a physical trigger (stand up, walk away from the screen) when you feel emotional.`,
      },
      {
        title: "Process Detachment",
        body: `The concept of process detachment is powerful: focus entirely on executing your process correctly, and detach from the outcome of any individual trade. If you execute your process correctly, the results will take care of themselves over a large sample of trades.\n\nThis is not indifference — you still care about results. But you understand that results are the consequence of process, not the object of focus. The trader who focuses on process will consistently outperform the one who focuses on P&L.`,
      },
      {
        title: "The Professional Mindset",
        body: `The professional trading mindset can be summarized in three principles: consistency over brilliance (follow your plan every day, not just when it's easy), process over outcome (judge yourself on execution quality, not trade results), and patience over urgency (wait for A-grade setups, don't force trades).\n\nDeveloping this mindset takes time and deliberate effort. But once internalized, it becomes a durable competitive advantage. The market is full of technically skilled traders who lose because of psychology. Be the trader who wins because of it.`,
      },
    ],
    keyPoints: [
      "Loss aversion causes most trading mistakes — recognize it",
      "Overconfidence after winning streaks is a major risk",
      "Each trade is independent — avoid the gambler's fallacy",
      "Meditation and journaling are professional performance tools",
      "Focus on process quality, not individual trade outcomes",
    ],
  },
  {
    id: 16,
    masterId: 16,
    track: "core",
    slug: "advanced-technical-patterns",
    title: "Advanced Technical Patterns",
    subtitle: "Structure first. Patterns second.",
    tag: "Advanced",
    pages: [
      {
        title: "Structure First",
        body: `Structure first. Patterns second. Before you can reliably trade technical patterns, you must understand the market structure they form within. A head and shoulders pattern in a strong uptrend is far less reliable than the same pattern at a major resistance level after an extended move.\n\nMarket structure is the foundation. Higher highs and higher lows define an uptrend. Lower highs and lower lows define a downtrend. When structure breaks — when price fails to make a new high in an uptrend — it's the first warning sign of a potential reversal.`,
      },
      {
        title: "Core Price Action Patterns",
        body: `Advanced candlestick patterns go beyond the basics. The Engulfing pattern, Pin Bar (Hammer/Shooting Star), Inside Bar, and Fakey pattern are the core patterns used by professional price action traders. Each pattern tells a story about the battle between buyers and sellers.\n\nThe Pin Bar is the most reliable single-candle reversal pattern. A long wick shows that price was rejected from a level — buyers or sellers stepped in aggressively. When a pin bar forms at a key level in the context of the larger trend, it's a high-probability setup.`,
      },
      {
        title: "Harmonic Patterns",
        body: `Harmonic patterns (Gartley, Butterfly, Bat, Crab) are advanced geometric patterns based on Fibonacci ratios. They identify high-probability reversal zones with precise entry, stop, and target levels.\n\nWhile complex to identify manually, they offer excellent risk-reward when properly executed. The key advantage of harmonic patterns is their precision — they define exact price zones where reversals are most likely, allowing for tight stop losses and large potential targets.`,
      },
      {
        title: "Multi-Timeframe Confluence",
        body: `Multi-timeframe confluence is the art of aligning signals across multiple timeframes. A bullish signal on the daily chart that aligns with a bullish signal on the 4-hour chart that aligns with a bullish signal on the 1-hour chart creates a high-confluence setup with a much higher probability of success than any single timeframe signal alone.\n\nThe standard approach: use the weekly/daily chart for direction and key levels, the 4-hour chart for setup identification, and the 1-hour or 15-minute chart for precise entry timing.`,
      },
      {
        title: "Volume Analysis",
        body: `Volume analysis adds another dimension to pattern trading. A breakout accompanied by high volume is far more reliable than a breakout on low volume. Volume confirms the conviction behind price movement.\n\nKey volume principles: rising price with rising volume confirms the trend. Rising price with falling volume warns of potential reversal. A breakout on high volume is more likely to sustain. A breakout on low volume is more likely to fail. Volume divergence (price making new highs while volume declines) is a powerful reversal signal.`,
      },
      {
        title: "Putting It All Together",
        body: `The highest-probability setups combine multiple elements: correct market structure (trend direction), a key level (support/resistance, Fibonacci, previous high/low), a price action pattern (pin bar, engulfing, inside bar), multi-timeframe confluence, and favorable volume.\n\nWhen all these elements align, you have what traders call a "confluence zone" — an area where multiple independent factors point to the same conclusion. These are the setups worth waiting for. Patience to wait for high-confluence setups is what separates advanced traders from intermediate ones.`,
      },
      {
        title: "Pattern Recognition Practice",
        body: `Pattern recognition is a skill that improves dramatically with deliberate practice. Spend time each week studying historical charts and identifying patterns. Use TradingView's bar replay feature to test your pattern recognition in real-time conditions.\n\nCreate a pattern library — a collection of screenshots showing your best examples of each pattern. Review this library regularly. Over time, your ability to instantly recognize high-quality setups will improve dramatically, and your decision-making speed will increase.`,
      },
    ],
    keyPoints: [
      "Always analyze market structure before looking for patterns",
      "Master the core price action patterns: Engulfing, Pin Bar, Inside Bar",
      "Harmonic patterns offer precise entry/stop/target levels",
      "Multi-timeframe confluence dramatically increases setup quality",
      "Volume confirms the conviction behind price moves",
    ],
    chartSlides: [
      {
        url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/slide_01_595d2068.png",
        caption: "Ichimoku Indicator — Full component breakdown on a live Gold/USD 4H chart. Includes Conversion Line, Base Line, Lagging Span, and Kumo Cloud analysis.",
        videoUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/ichimoku_final_4d37dab2.mp4",
      },
      {
        url: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/slide_02_6a9cea33.png",
        caption: "Understanding Fibonacci Retracements — Bullish and bearish retracement diagrams showing the 0.382, 0.5, 0.618 (Golden Ratio), 0.786, and 0.886 key levels.",
        videoUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/fibonacci_final_90e0c6ee.mp4",
      },
    ],
  },
  {
    id: 17,
    masterId: 17,
    track: "core",
    slug: "smart-money-concepts",
    title: "Smart Money Concepts",
    subtitle: "Understanding institutional order flow",
    tag: "Advanced",
    videoUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/module17_smart_money_concepts_08aac286.mp4",
    pages: [
      {
        title: "The Smart Money Framework",
        body: `Smart Money Concepts (SMC) is a framework for understanding how institutional traders — banks, hedge funds, and market makers — operate in the market. The premise is that retail traders consistently lose because they trade against institutional order flow, not with it.\n\nThe key insight of SMC is that institutions cannot fill their massive orders at a single price. They need liquidity — they need retail traders on the other side of their trades. Understanding where institutions hunt for liquidity gives you a significant edge.`,
      },
      {
        title: "Order Blocks",
        body: `Order blocks are the foundation of SMC. An order block is the last bullish or bearish candle before a significant move in the opposite direction. It represents the area where institutional orders were placed.\n\nWhen price returns to an order block, it often finds strong support or resistance because institutions defend their positions. Identifying order blocks on higher timeframes (daily, 4-hour) and waiting for price to return to them creates high-probability entry opportunities with clearly defined risk.`,
      },
      {
        title: "Fair Value Gaps",
        body: `Fair Value Gaps (FVGs) are price inefficiencies created when price moves so quickly that it leaves a "gap" in the market. These gaps act as magnets — price tends to return to fill them.\n\nAn FVG is identified by three consecutive candles where the first candle's high and the third candle's low don't overlap (for a bullish FVG). This gap represents an area where no trading occurred, and the market is drawn back to "balance" this inefficiency. Identifying FVGs on higher timeframes and waiting for price to return to them creates high-probability entry opportunities.`,
      },
      {
        title: "Liquidity Sweeps",
        body: `Liquidity sweeps are one of the most powerful concepts in SMC. Institutions deliberately push price beyond obvious support/resistance levels (where retail stop losses cluster) to trigger those stops and fill their own orders. After the sweep, price reverses sharply.\n\nTrading the reversal after a liquidity sweep is a core SMC strategy. The setup: identify a key level where retail stop losses are clustered (below a swing low or above a swing high). Wait for price to sweep through that level. Enter the reversal trade as price snaps back. This is how institutions use retail traders as liquidity.`,
      },
      {
        title: "Break of Structure & Change of Character",
        body: `Break of Structure (BOS) and Change of Character (CHoCH) are SMC terms for identifying trend changes. A BOS confirms the existing trend — price breaks a previous high (in an uptrend) or a previous low (in a downtrend), confirming continuation.\n\nA CHoCH signals a potential reversal. In an uptrend, a CHoCH occurs when price fails to make a new high and instead breaks below the most recent swing low. This is the first indication that the trend may be changing. Understanding the difference between BOS and CHoCH helps you stay on the right side of the market.`,
      },
      {
        title: "SMC Trading Strategy",
        body: `A complete SMC trading strategy combines all the concepts: First, identify the higher timeframe trend using BOS and CHoCH. Second, identify key order blocks and FVGs on the higher timeframe. Third, wait for a liquidity sweep at a key level. Fourth, look for a lower timeframe entry confirmation (pin bar, engulfing candle) at the order block or FVG. Fifth, enter with stop loss beyond the sweep point and target the next liquidity pool.\n\nThis strategy aligns you with institutional order flow, giving you the highest probability entries with clearly defined risk.`,
      },
      {
        title: "Putting SMC Into Practice",
        body: `Mastering SMC requires significant screen time and practice. Start by identifying order blocks and FVGs on historical charts without the pressure of real-time trading. Use TradingView's bar replay to practice identifying liquidity sweeps and CHoCH signals in real-time conditions.\n\nSMC is not a magic system — it's a framework for understanding market mechanics. Combined with solid risk management and disciplined execution, it provides a genuine edge in the markets. The traders who master SMC consistently outperform those using conventional retail strategies.`,
      },
      {
        title: "Advanced SMC Concepts",
        body: `As you advance in SMC, explore these deeper concepts: Premium and Discount Zones (trading from discount in uptrends and premium in downtrends), Inducement (how institutions create false signals to trap retail traders before the real move), and Mitigation Blocks (order blocks that have been partially filled and may provide weaker reactions).\n\nThe SMC community is active on social media and YouTube, with many professional traders sharing real-time analysis. Engage with this community, study their analysis, and compare it to your own. This collaborative learning accelerates your development significantly.`,
      },
    ],
    keyPoints: [
      "Institutions need liquidity — they trade against retail traders",
      "Order blocks mark areas of institutional interest",
      "Fair Value Gaps act as price magnets",
      "Liquidity sweeps trap retail traders before the real move",
      "BOS confirms trend; CHoCH signals potential reversal",
    ],
  },
  {
    id: 18,
    masterId: 18,
    track: "core",
    slug: "developing-trader-intuition",
    title: "Developing Trader Intuition",
    subtitle: "The edge beyond the edge",
    tag: "Advanced",
    pages: [
      {
        title: "What Is Trader Intuition?",
        body: `The Edge Beyond the Edge. After mastering the technical and psychological aspects of trading, the most experienced traders develop something that can't be taught directly — intuition. This is the ability to read market conditions and make high-quality decisions faster than conscious analysis allows.\n\nTrader intuition is not mystical. It's the result of thousands of hours of deliberate practice, deep pattern recognition built through extensive screen time, and a thorough understanding of market mechanics.`,
      },
      {
        title: "Building Intuition Through Deliberate Practice",
        body: `Developing intuition requires deliberate practice — not just passive screen time. Deliberate practice means actively testing your pattern recognition, reviewing your errors, and pushing yourself to recognize patterns in new contexts. Simply watching charts for hours without active engagement builds very little intuition.\n\nPractical exercises: use TradingView's bar replay to test your real-time pattern recognition, keep a "chart reading" journal where you write your market read before checking what happened next, and regularly review your best and worst trades to understand what you saw (or missed).`,
      },
      {
        title: "Reading the Tape",
        body: `The concept of "reading the tape" — observing the speed and rhythm of price movement, the size of candles, the behavior at key levels — is a form of intuition that develops over time.\n\nFast, decisive moves through levels signal strong conviction. Slow, grinding moves signal uncertainty. Large candles show strong participation. Small candles show indecision. The way price approaches a key level tells you something about the likely outcome. Learning to read these subtle signals is what separates experienced traders from novices.`,
      },
      {
        title: "Intuition vs. Rules",
        body: `Intuition should complement your rules-based system, not replace it. Use intuition to filter out technically valid setups that "feel wrong" and to add conviction to setups that "feel right." Never use intuition as an excuse to break your rules.\n\nA common mistake is confusing intuition with impulse. True intuition is calm, quiet, and based on deep pattern recognition. Impulse is loud, urgent, and based on emotion. If you feel a strong urge to break your rules, that's impulse — not intuition.`,
      },
      {
        title: "The Path to Intuition",
        body: `The path to intuition is simple but not easy: trade consistently, review diligently, and be patient. Most traders develop meaningful intuition after 2-3 years of serious, focused practice.\n\nThe milestones on this path: after 6 months, you'll start recognizing common patterns automatically. After 1 year, you'll develop a "feel" for market rhythm. After 2-3 years, you'll be able to read market context quickly and accurately. After 5+ years, your intuition will be a genuine competitive advantage.`,
      },
    ],
    keyPoints: [
      "Intuition is pattern recognition built through deliberate practice",
      "Deliberate practice beats passive screen time every time",
      "Learn to read the tape — speed and rhythm of price movement",
      "Use intuition to complement rules, never to replace them",
      "Meaningful trading intuition typically takes 2-3 years to develop",
    ],
  },
  {
    id: 19,
    masterId: 19,
    track: "core",
    slug: "data-driven-trader",
    title: "The Data-Driven Trader",
    subtitle: "Using statistics to optimize your performance",
    tag: "Advanced",
    pages: [
      {
        title: "Trading as a Numbers Game",
        body: `The best traders treat their trading like a business, and every business runs on data. The data-driven trader doesn't rely on feelings or memories to assess their performance — they rely on statistics.\n\nYour core trading statistics should include: win rate (percentage of trades that are profitable), average risk-reward ratio, expectancy, profit factor (gross profit divided by gross loss), and maximum drawdown (the largest peak-to-trough decline in your account).`,
      },
      {
        title: "Expectancy — Your North Star",
        body: `Expectancy is the most important statistic. A positive expectancy means your strategy makes money over a large sample of trades. A negative expectancy means it loses money, regardless of how good individual trades feel.\n\nFormula: Expectancy = (Win Rate × Average Win) - (Loss Rate × Average Loss). Example: 40% win rate, average win $200, average loss $100. Expectancy = (0.40 × $200) - (0.60 × $100) = $80 - $60 = $20 per trade. This means on average, each trade makes $20. Over 100 trades, that's $2,000.`,
      },
      {
        title: "Statistical Significance",
        body: `Statistical significance matters. You cannot draw meaningful conclusions from 10 or 20 trades. You need at least 100 trades to have a statistically meaningful sample. This is why backtesting over hundreds of historical trades is so important before going live.\n\nWith fewer than 100 trades, variance dominates. A strategy with a 50% win rate could easily show a 70% win rate over 20 trades by chance. With 200+ trades, the statistics become reliable indicators of true performance.`,
      },
      {
        title: "A/B Testing Your Strategy",
        body: `A/B testing your strategy involves making one change at a time and measuring the impact on your statistics. If you change your entry criteria, your stop placement, and your target simultaneously, you won't know which change improved or hurt your performance.\n\nChange one variable at a time, run it for 50-100 trades, then evaluate the impact. This scientific approach to strategy development produces reliable improvements. It's slower than making multiple changes at once, but the results are far more trustworthy.`,
      },
      {
        title: "Visualizing Your Performance",
        body: `Data visualization helps you spot patterns that raw numbers hide. Chart your equity curve — it should be a smooth, upward-sloping line with shallow drawdowns. A jagged, volatile equity curve indicates inconsistent execution. A long flat period followed by a sharp rise indicates you're only profitable in specific market conditions.\n\nOther useful visualizations: P&L by day of week (do you lose money on Mondays?), P&L by session (are you better in London or New York?), P&L by instrument (which markets are you most profitable in?).`,
      },
      {
        title: "Building Your Data Infrastructure",
        body: `Building a data infrastructure doesn't require advanced technical skills. A well-designed spreadsheet can track all the statistics you need. Key columns: date, instrument, direction, entry, stop, target, exit, P&L, R-multiple (how many R's did you make or lose?), setup type, and grade.\n\nReview your data monthly and quarterly. Look for your edge — the conditions under which you perform best. Then ruthlessly focus on those conditions and avoid the ones where your statistics are poor. This data-driven optimization is how professional traders continuously improve.`,
      },
    ],
    keyPoints: [
      "Track win rate, risk-reward, expectancy, profit factor, and drawdown",
      "Expectancy is your most important performance metric",
      "You need 100+ trades for statistically meaningful conclusions",
      "Change one variable at a time when optimizing your strategy",
      "Visualize your equity curve to spot execution inconsistencies",
    ],
  },
  {
    id: 20,
    masterId: 20,
    track: "core",
    slug: "trading-as-a-business",
    title: "Trading as a Business",
    subtitle: "Building a sustainable, professional trading operation",
    tag: "Advanced",
    pages: [
      {
        title: "The Business Mindset",
        body: `The traders who succeed long-term are those who treat trading as a business, not a hobby. This means having a business plan, managing expenses, tracking performance, paying taxes, and continuously investing in their education and tools.\n\nWithout a business mindset, trading becomes an expensive hobby. With it, trading becomes a scalable, sustainable source of income. The shift in perspective changes everything — from how you manage risk to how you invest in your development.`,
      },
      {
        title: "Your Trading Business Plan",
        body: `Your trading business plan should define your goals (income targets, account growth targets), your strategy (what you trade and how), your risk management framework, your capital requirements, and your timeline for reaching profitability.\n\nSet realistic goals. A professional trader typically targets 3-10% monthly returns, not 100% in a month. Consistent, compounding returns are far more valuable than spectacular but inconsistent results. A 5% monthly return compounds to 80% annually — that's exceptional performance.`,
      },
      {
        title: "Accounting & Tax",
        body: `Accounting and tax considerations are often overlooked by new traders. In most jurisdictions, trading profits are taxable. Keep meticulous records of every trade, including entry date, exit date, profit/loss, and fees paid.\n\nConsult a tax professional who specializes in trading income. The tax treatment of trading profits varies significantly by country, trading frequency, and account type. Getting this right from the start saves significant money and stress later.`,
      },
      {
        title: "Continuous Education",
        body: `Continuous education is a business expense. The markets evolve, new strategies emerge, and the best traders never stop learning. Budget for books, courses, mentorship, and trading tools.\n\nThe return on investment for quality education far exceeds the cost. A $500 course that improves your win rate by 5% could be worth thousands of dollars in improved trading performance over a year. Treat education as an investment, not an expense.`,
      },
      {
        title: "Scaling Your Trading Business",
        body: `Scaling your trading business follows a natural progression: start small, prove your edge, increase position sizes gradually, and eventually explore prop firm funding or investor capital to accelerate growth. Never scale faster than your psychology can handle.\n\nThe mindset shift from "trader" to "trading business owner" is profound. A business owner thinks about systems, processes, and long-term sustainability. A gambler thinks about the next trade. Which one do you want to be?`,
      },
    ],
    keyPoints: [
      "Treat trading as a business with a formal business plan",
      "Keep meticulous records for tax purposes",
      "Budget for continuous education — it's your best investment",
      "Scale gradually — never faster than your psychology allows",
      "Think like a business owner, not a gambler",
    ],
  },
  {
    id: 21,
    masterId: 21,
    track: "core",
    slug: "macro-awareness",
    title: "Macro Awareness & News Trading",
    subtitle: "Understanding the big picture that moves markets",
    tag: "Advanced",
    pages: [
      {
        title: "The Big Picture",
        body: `Every price movement in the financial markets is ultimately driven by the flow of money between asset classes, countries, and sectors. Macro awareness is the ability to understand these large-scale forces and use them to inform your trading decisions.\n\nYou don't need to be an economist to benefit from macro awareness. You simply need to understand the key drivers of the markets you trade and how major events are likely to affect them.`,
      },
      {
        title: "Central Bank Policy",
        body: `Central bank policy is the most powerful driver of financial markets. When the Federal Reserve raises interest rates, the US dollar typically strengthens, bond prices fall, and growth stocks come under pressure. When central banks cut rates, the opposite tends to occur.\n\nFollowing central bank communications (FOMC statements, press conferences, meeting minutes) gives you a significant fundamental edge. The key is understanding not just what central banks do, but what they signal about future policy — markets move on expectations, not just current reality.`,
      },
      {
        title: "The Economic Calendar",
        body: `The economic calendar is your macro awareness tool. Key economic releases include: Non-Farm Payrolls (NFP) — the most important monthly US economic release, Consumer Price Index (CPI) — the primary inflation measure, GDP growth rates, Retail Sales, and PMI data.\n\nThese releases can cause significant volatility and trend changes. High-impact releases can move markets 50-200 pips in seconds. Understanding the expected outcome versus the actual outcome is key — markets react to surprises, not to the absolute number.`,
      },
      {
        title: "News Trading Strategies",
        body: `News trading strategies involve positioning before or after major economic releases. Before-release trading (fading the expected move) is extremely high risk and not recommended for most traders.\n\nAfter-release trading (trading the reaction) is more reliable — wait for the initial volatility to settle (usually 5-15 minutes), then trade the established direction. The market often "tests" the initial reaction before committing to a direction. Patience in the first few minutes after a release is rewarded.`,
      },
      {
        title: "Geopolitical Events & Safe Havens",
        body: `Geopolitical events — elections, wars, trade disputes, sanctions — can cause sudden, sharp moves in specific markets. Safe-haven assets (gold, Japanese yen, Swiss franc) tend to rise during periods of geopolitical uncertainty. Risk assets (stocks, commodity currencies) tend to fall.\n\nDevelop a mental model of how different types of events affect different markets. This allows you to quickly assess the likely impact of breaking news and position accordingly, or to avoid markets that are likely to be volatile and unpredictable.`,
      },
      {
        title: "Intermarket Relationships",
        body: `The intermarket relationships between asset classes provide powerful confirmation signals. When stocks are rising and gold is falling, the market is in "risk-on" mode. When stocks are falling and gold is rising, the market is in "risk-off" mode.\n\nAligning your trades with the prevailing risk sentiment improves your probability of success. A long position on a risk currency (AUD, NZD, CAD) is much stronger when the broader market is in risk-on mode. Understanding these relationships adds a powerful macro filter to your technical analysis.`,
      },
    ],
    keyPoints: [
      "Central bank policy is the most powerful market driver",
      "Follow the economic calendar for key data releases",
      "Trade the reaction to news, not the anticipation",
      "Safe-haven assets rise during geopolitical uncertainty",
      "Use intermarket relationships to confirm your directional bias",
    ],
  },
  {
    id: 22,
    masterId: 28,
    track: "core",
    slug: "order-flow-and-depth-of-market",
    title: "Order Flow & Depth of Market",
    subtitle: "Reading the invisible hand behind every price move",
    tag: "Advanced",
    pages: [
      {
        title: "Why Price Moves",
        body: `Most traders study charts. Professional traders study what creates charts — the actual flow of orders between buyers and sellers. Order flow analysis is the discipline of reading the real-time battle between supply and demand before it shows up as a completed candle on your chart.

Every price move is caused by an imbalance between buy orders and sell orders. When more aggressive buyers enter the market than sellers, price rises. When sellers dominate, price falls. The chart is simply a historical record of this ongoing negotiation. Order flow lets you see the negotiation as it happens.

This module covers the tools and techniques professional traders use to read order flow: the Depth of Market (DOM), the tape, volume delta, and footprint charts. These are the tools used by institutional traders, prop firm traders, and serious retail traders who want to understand markets at a deeper level than candlestick patterns alone.`,
      },
      {
        title: "The Depth of Market (DOM)",
        body: `The Depth of Market — also called the Order Book or Level 2 — shows you the pending buy and sell orders waiting to be filled at each price level. It is a real-time window into the supply and demand sitting just above and below the current price.

The DOM displays two columns: bids (buyers waiting to buy below current price) and asks (sellers waiting to sell above current price). The size of these orders tells you where significant liquidity is concentrated. Large clusters of orders at a price level often act as support or resistance because price must absorb all that liquidity before it can move through.

Key things to watch for: large iceberg orders that refresh as they are filled (indicating institutional activity), thin areas in the book where price may move quickly, and sudden pulling of large orders which can signal a false level. The DOM is most useful in liquid markets like index futures, major forex pairs, and gold.`,
      },
      {
        title: "Volume Delta & Footprint Charts",
        body: `Volume delta is the difference between buying volume and selling volume within a given candle. A positive delta means more aggressive buyers entered. A negative delta means sellers dominated. Delta divergence — when price moves up but delta is negative — is one of the most powerful signals in order flow analysis.

Footprint charts show you the volume traded at each individual price level within a candle. Instead of a simple OHLC candle, a footprint shows exactly how many contracts traded at each price tick. This reveals where the real battle happened inside the candle.

Key footprint patterns: absorption (large selling volume at a level but price doesn't fall — buyers are absorbing all the selling), exhaustion (volume drying up as a move extends), and high-volume nodes (price levels where enormous volume traded — these become significant support/resistance in future sessions).`,
      },
      {
        title: "Reading the Tape",
        body: `The tape — also called time and sales — is the real-time record of every executed trade: price, size, and direction. Before modern charting software, professional traders read the tape to understand market sentiment and institutional activity.

Large prints appearing consistently on the bid indicate aggressive selling. Large prints on the ask indicate aggressive buying. When you see a series of large buy prints at a key support level, it suggests an institution is accumulating a position. When large sell prints appear at resistance, distribution may be occurring.

The tape is most useful when combined with chart analysis. A bullish chart pattern becomes significantly more reliable when the tape shows aggressive buying at the breakout point. A bearish reversal pattern is confirmed when large sell orders appear as price tests resistance. The tape adds a dimension of real-time confirmation that no lagging indicator can provide.`,
      },
      {
        title: "Applying Order Flow in Your Trading",
        body: `Order flow analysis is not a standalone strategy — it is a confirmation and timing tool that layers on top of your existing technical analysis. The workflow is: identify the setup on the chart, then use order flow to time the entry with precision.

For example: you identify a bullish setup at a key support level on the 1-hour chart. Instead of entering immediately, you drop to the DOM and watch. If you see large bid orders stacking at support and the tape showing aggressive buying, you enter. If the DOM shows thin bids and the tape shows selling, you wait or skip the trade.

This approach dramatically improves your entry timing and reduces the frequency of being stopped out by normal market noise. Start by paper trading with the DOM visible until you can read it fluently without overthinking.`,
      },
    ],
    keyPoints: [
      "Order flow reveals the cause of price moves, not just the effect",
      "The DOM shows pending liquidity — large orders create real support/resistance",
      "Volume delta divergence is one of the most reliable order flow signals",
      "Footprint charts show the battle inside each candle at the tick level",
      "Use order flow to time entries on chart setups, not as a standalone strategy",
    ],
  },
  {
    id: 23,
    masterId: 43,
    track: "core",
    slug: "multi-asset-correlation",
    title: "Multi-Asset Correlation & Intermarket Analysis",
    subtitle: "How global markets move together — and how to trade it",
    tag: "Advanced",
    pages: [
      {
        title: "Markets Don't Move in Isolation",
        body: `Every market you trade exists within a web of relationships with other markets. Gold and the US Dollar move inversely. Oil and the Canadian Dollar are positively correlated. US equities and the Japanese Yen have a strong inverse relationship. Understanding these correlations is not optional for a professional trader — it is foundational.

Intermarket analysis is the study of these relationships. It was popularised by John Murphy, whose work demonstrated that bonds, stocks, commodities, and currencies all influence each other in predictable ways. A trader who only watches their own chart is missing the bigger picture that determines where price is actually going.

This module teaches you the major intermarket relationships, how to use them to confirm your trades, and how to spot when correlations are breaking down — which itself is a powerful trading signal.`,
      },
      {
        title: "The Four Major Asset Classes",
        body: `The four major asset classes — currencies, bonds, equities, and commodities — are in constant dialogue with each other. Understanding the typical flow between them gives you a macro framework for every trade you take.

The classic risk-on/risk-off framework is the foundation. In risk-on environments, money flows into equities, high-yield currencies (AUD, NZD, CAD), and commodities. Safe havens like the Japanese Yen, Swiss Franc, US Dollar, and gold are sold. In risk-off environments, the opposite occurs — money flees to safety.

Bond yields are particularly important. Rising yields typically strengthen the currency of that country. Rising US yields tend to strengthen the Dollar, which pressures gold and emerging market currencies. Watching the US 10-year Treasury yield is one of the most important macro habits a CFD trader can develop.`,
      },
      {
        title: "Key Correlations Every CFD Trader Must Know",
        body: `Gold vs US Dollar: Strong inverse correlation. When the Dollar strengthens, gold typically falls. When the Dollar weakens, gold rises. This is because gold is priced in Dollars — a stronger Dollar makes gold more expensive for foreign buyers.

Oil vs Canadian Dollar: Canada is one of the world's largest oil exporters. When oil prices rise, the CAD strengthens. When oil falls, CAD weakens. Trading USD/CAD with an eye on crude oil price action gives you a significant edge.

US Equities vs Japanese Yen: The Yen is a classic safe-haven currency. When US stocks rise (risk-on), investors sell Yen and buy higher-yielding assets. When stocks fall sharply (risk-off), the Yen strengthens dramatically.

AUD/USD vs Commodities: Australia is a major commodity exporter. The AUD is highly sensitive to iron ore, copper, and gold prices. A commodity supercycle is bullish for AUD.`,
      },
      {
        title: "Using Correlations to Confirm Trades",
        body: `Correlations are most valuable as confirmation tools. Before entering a trade, check whether the correlated market is supporting your directional bias.

Example: You want to buy gold. Check the Dollar Index (DXY). If the DXY is showing weakness — breaking below support, making lower highs — this confirms your gold long. If the DXY is strengthening, your gold long is swimming against the current.

Example: You want to sell USD/CAD. Check crude oil. If oil is breaking out to the upside, this strongly supports your CAD long. If oil is in a downtrend, reconsider.

The key rule: never take a trade where the correlated market is strongly moving against you. A trade with correlated confirmation has a meaningfully higher probability of success than a trade taken in isolation.`,
      },
      {
        title: "When Correlations Break Down",
        body: `Correlations are not fixed laws — they are tendencies that hold most of the time but break down during unusual market conditions. Recognising when a correlation is breaking down is itself a powerful trading signal.

When gold rises despite a strengthening Dollar, it typically signals extreme fear or a major geopolitical event driving safe-haven demand regardless of currency dynamics.

When equities and bonds both fall simultaneously — which normally don't happen together — it signals a liquidity crisis where investors are forced to sell everything to raise cash. This was seen in March 2020 and during the 2022 rate shock.

Track correlations over a rolling 20-day and 60-day window. When a historically strong correlation drops significantly, treat it as a warning signal requiring you to adjust your trading approach.`,
      },
    ],
    keyPoints: [
      "Every market exists within a web of intermarket relationships",
      "The risk-on/risk-off framework governs global capital flows",
      "Gold and the Dollar have a strong inverse correlation",
      "Always check correlated markets before entering a trade",
      "Correlation breakdowns are powerful signals of unusual market conditions",
    ],
  },
  {
    id: 24,
    track: "masterclass",
    slug: "advanced-risk-and-portfolio-management",
    title: "Advanced Risk & Portfolio Management",
    subtitle: "Managing multiple positions and protecting your account at scale",
    tag: "Advanced",
    pages: [
      {
        title: "Beyond the Single Trade",
        body: `Most trading education focuses on managing risk on a single trade. But professional traders manage risk at the portfolio level — across multiple open positions, across different markets, and across different timeframes simultaneously.

If you have three long positions in correlated markets — say, long EUR/USD, long GBP/USD, and long AUD/USD — you are not taking three separate risks. You are essentially taking one large directional bet against the Dollar. A single Dollar-strengthening event can hit all three positions at once.

The shift from single-trade risk management to portfolio risk management is one of the most important transitions a developing trader makes.`,
      },
      {
        title: "Correlation-Adjusted Position Sizing",
        body: `When you hold multiple positions in correlated markets, you must adjust your position sizing to account for the combined risk. Treat correlated positions as a single position for risk calculation purposes.

If your standard risk per trade is 1% of account, and you want to hold three correlated positions, each position should be sized at 0.33% — so your total correlated exposure remains at 1%. This prevents a single macro move from wiping out 3% of your account in one event.

Conversely, when you hold positions in negatively correlated markets — for example, long gold and long Dollar — you have a natural hedge. The positions partially offset each other, which allows you to size each one slightly larger than you would in isolation.`,
      },
      {
        title: "Drawdown Management at the Portfolio Level",
        body: `Drawdown is inevitable. Every trader, no matter how skilled, experiences periods where multiple trades go wrong in sequence. The professional response to drawdown is not to trade harder — it is to trade smaller.

Implement a tiered drawdown response system. At 5% drawdown from your account peak, reduce position size by 25%. At 10% drawdown, reduce by 50%. At 15% drawdown, stop trading entirely and review your strategy.

The psychological pressure during drawdown is the greatest threat to your trading. When you are down 10%, the temptation to make it back by taking larger positions is overwhelming. This is how traders blow accounts. The tiered system removes the decision from your hands — it is a rule, not a choice.`,
      },
      {
        title: "Scaling In and Scaling Out",
        body: `Amateur traders enter and exit positions in a single transaction. Professional traders scale — they build positions gradually as the trade confirms, and they exit in stages to lock in profit while letting winners run.

Scaling in: Enter with 50% of your intended position size at your initial entry point. If the trade moves in your favour and confirms your thesis, add the remaining 50% at the first pullback. This reduces your average entry risk and ensures you only build a full position in trades that are working.

Scaling out: Take partial profit at your first target (typically 1:1 risk-reward), move your stop to breakeven on the remainder, then let the rest run to your full target. If you take 50% profit at 1R and let the rest run to 3R, your average exit is 2R — significantly better than holding all and exiting at 1R.`,
      },
      {
        title: "The Professional Risk Framework",
        body: `Bring everything together into a comprehensive risk framework that governs every trading decision you make. This is not a checklist — it is a system that runs automatically in the background of every trade.

Your framework should define: maximum risk per trade (1-2% of account), maximum correlated exposure (treat correlated positions as one), maximum daily loss limit (stop trading for the day at -3%), maximum weekly loss limit (reduce size by 50% after -5% week), maximum drawdown before full review (-15% from peak).

The traders who survive long-term are not the ones who make the most money in good periods — they are the ones who lose the least in bad periods. Capital preservation is the foundation of compounding. Protect the base, and the returns will follow.`,
      },
    ],
    keyPoints: [
      "Manage risk at the portfolio level, not just the single-trade level",
      "Correlated positions must be sized as a single combined exposure",
      "Implement a tiered drawdown response system before you need it",
      "Scale in to build conviction, scale out to lock profit while letting winners run",
      "Capital preservation is the foundation of long-term compounding",
    ],
  },
  {
    id: 25,
    track: "masterclass",
    slug: "trading-the-news-and-economic-events",
    title: "Trading News & Economic Events",
    subtitle: "Turning high-impact data releases into structured opportunities",
    tag: "Advanced",
    pages: [
      {
        title: "Why News Moves Markets",
        body: `Financial markets are forward-looking. They are constantly pricing in expectations about the future — future growth, future inflation, future interest rates. When economic data is released, markets react not to the absolute number, but to the difference between the actual result and what was expected.

This is the core principle of news trading: the market reaction is driven by the surprise factor. If the US Non-Farm Payrolls report is expected to show 200,000 new jobs and the actual figure comes in at 350,000, the Dollar will typically surge — not because 350,000 is a good number in absolute terms, but because it was 150,000 better than expected.

Understanding this distinction transforms how you approach economic data. You are not trying to predict whether the economy is good or bad. You are trying to assess whether the data will surprise the market — and in which direction.`,
      },
      {
        title: "The Economic Calendar — Your Trading Bible",
        body: `The economic calendar lists every scheduled data release, central bank meeting, and major speech that can move markets. Serious traders review the calendar every morning before the session begins. It is non-negotiable.

The most market-moving events for CFD traders are: Non-Farm Payrolls (first Friday of each month — massive Dollar volatility), Federal Reserve interest rate decisions (8 times per year), Consumer Price Index / inflation data (monthly — central bank policy driver), GDP releases (quarterly), and central bank speeches from the Fed Chair, ECB President, and Bank of England Governor.

Colour-code your calendar by impact. Red events (high impact) require your full attention — either trade them actively or close positions before they release. Orange events (medium impact) are worth monitoring. Yellow events (low impact) can generally be ignored.`,
      },
      {
        title: "The Straddle Strategy",
        body: `The straddle is the most common news trading strategy. Place a buy stop above the current price and a sell stop below it before a major news release. Whichever direction price moves, one of your orders gets triggered.

Setup: 15-30 minutes before the news release, identify the recent range. Place a buy stop 10-15 pips above the range high and a sell stop 10-15 pips below the range low. Set stop losses on both orders. When the news hits, price will typically break out sharply in one direction.

Critical rule: immediately cancel the unfilled order once one side is triggered. If you leave both orders open, a sharp spike followed by a reversal can trigger both — leaving you with two losing positions. The straddle works best on NFP, Fed rate decisions, and major CPI releases.`,
      },
      {
        title: "Trading the Reaction, Not the Release",
        body: `Many experienced traders avoid the initial spike entirely and instead trade the reaction — the price action that develops in the 15-60 minutes after the news hits. This approach avoids the chaotic, spread-widening volatility of the first few seconds and trades the more structured move that follows.

The reaction trade: wait for the initial spike to complete (usually within 2-3 minutes), identify the new support/resistance level established by the spike, then trade a pullback to that level. If NFP was strongly bullish and the Dollar spiked up, wait for a pullback to the breakout level and buy the retest.

This approach is more consistent and less stressful than trying to catch the initial move. The spreads have normalised, the chart has established a clear structure, and you are trading with the confirmed direction rather than guessing.`,
      },
      {
        title: "Risk Management Around News",
        body: `News events are the most dangerous moments in trading. Spreads widen dramatically, slippage is common, and price can move hundreds of pips in seconds.

Rule 1: Never hold a position through a high-impact news event unless you have deliberately chosen to trade it. If you are in a swing trade and NFP is tomorrow, either close the position or hedge it.

Rule 2: Use wider stops during news trading. Normal stop distances are insufficient when spreads widen to 5-10 times their normal level.

Rule 3: Reduce position size for news trades — typically 0.5% rather than your standard 1-2%.

Rule 4: Define in advance which events you will and won't trade. Some traders only trade NFP and Fed decisions. Others avoid all news entirely. Write the rule in your trading plan and stick to it — emotional decisions in the heat of a news release are almost always wrong.`,
      },
    ],
    keyPoints: [
      "Markets react to the surprise factor, not the absolute value of economic data",
      "Review the economic calendar every morning — it is non-negotiable",
      "The straddle strategy captures the directional move regardless of which way it goes",
      "Trading the reaction (15-60 minutes after) is more consistent than trading the spike",
      "Never hold a position through high-impact news without a deliberate plan",
    ],
  },
  {
    id: 26,
    track: "masterclass",
    slug: "prop-firm-mastery",
    title: "Prop Firm Mastery",
    subtitle: "How to pass challenges, get funded, and scale to six figures",
    tag: "Advanced",
    pages: [
      {
        title: "The Prop Firm Opportunity",
        body: `Proprietary trading firms have transformed the landscape for retail traders. For the first time in history, a trader with a proven strategy can access $100,000, $200,000, or even $1,000,000 in trading capital — and keep 80-90% of the profits.

The model is straightforward: you pay a one-time challenge fee (typically $100-500 depending on account size), pass a two-phase evaluation that tests your trading discipline, and receive a funded account. From that point, you trade the firm's capital and receive a profit split — typically 80% to you, 20% to the firm.

The top prop firms — FTMO, MyForexFunds, The Funded Trader, True Forex Funds — collectively fund thousands of traders every month. The best traders in these programs earn $10,000-$50,000 per month trading capital they never had to risk.`,
      },
      {
        title: "Understanding the Challenge Rules",
        body: `Every prop firm challenge has specific rules that you must follow precisely. Violating any of them — even accidentally — results in immediate failure.

The standard rules across most firms: maximum daily drawdown (typically 5% — if you lose 5% in one day, the account is failed), maximum total drawdown (typically 10%), profit target for Phase 1 (typically 8-10%), profit target for Phase 2 (typically 5%), minimum trading days (typically 10 days), and restrictions on trading during major news events.

The daily drawdown rule is the most common reason traders fail challenges. It resets every day at midnight server time. If you are down 3% on a day and take another trade that loses 2%, you are at 5% — failed. Many traders fail not because of bad strategy, but because they don't respect the daily drawdown limit.`,
      },
      {
        title: "The Challenge Mindset",
        body: `The biggest mistake traders make in prop firm challenges is treating them like a race. They see the profit target and try to hit it as fast as possible, taking oversized positions and ignoring their normal risk management. This is exactly backwards.

The challenge is a test of discipline, not a test of how fast you can make money. The firms are looking for traders who can make 10% over 30 days while never violating the drawdown rules. Consistency and discipline are what they are paying for.

Approach the challenge exactly as you would trade a live account. Use your normal position sizes (1-2% risk per trade). Follow your strategy rules without deviation. If you have a losing day, stop trading for the day — do not try to recover losses. The profit target will come naturally if you trade well.`,
      },
      {
        title: "Scaling Your Funded Account",
        body: `Once funded, the goal shifts from passing the challenge to building a sustainable, growing income stream. Most prop firms have scaling programs — if you consistently hit profit targets over 3-6 months, they increase your account size.

The scaling path at a typical firm: start at $100,000 funded account, earn 10% profit over 3 months, account scaled to $200,000. Earn another 10%, scaled to $400,000. The best traders in these programs reach $1,000,000+ in funded capital within 12-18 months.

The key to scaling is consistency over performance. A trader who makes 3-4% per month consistently will scale faster than a trader who makes 15% one month and loses 8% the next. The firms reward predictability — it tells them you have a genuine edge, not just luck.`,
      },
      {
        title: "Building a Prop Trading Business",
        body: `The most successful prop traders treat their funded accounts as a business, not a hobby. They have systems, processes, and metrics — just like any professional operation.

Track your key metrics monthly: win rate, average risk-reward, profit factor, maximum drawdown, number of trading days. These numbers tell you whether your edge is intact or deteriorating.

Build a prop trading income that is not dependent on any single firm. Having capital at 3-5 different firms protects you from any single firm's issues.

The end goal is to use prop firm capital to build your own trading capital. Take a portion of your monthly prop firm earnings and deposit it into your own personal trading account. Over 2-3 years of consistent prop trading, you can build a personal account large enough to trade independently — at which point you keep 100% of the profits.`,
      },
    ],
    keyPoints: [
      "Prop firms let you trade $100K-$1M in capital for a small challenge fee",
      "The daily drawdown rule is the most common reason traders fail challenges",
      "Treat the challenge like a live account — discipline, not speed, wins",
      "Scaling programs can grow your funded capital to $1M+ within 18 months",
      "Diversify across 3-5 prop firms to build a resilient trading income",
    ],
  },
  {
    id: 27,
    track: "masterclass",
    slug: "building-a-trading-system",
    title: "Building a Complete Trading System",
    subtitle: "From edge to execution — a systematic approach to consistent profits",
    tag: "Advanced",
    pages: [
      {
        title: "What Is a Trading System?",
        body: `A trading strategy tells you when to enter and exit trades. A trading system is something far more comprehensive — it is the complete infrastructure that governs every aspect of your trading operation.

Most traders have a strategy. Very few have a system. This distinction explains why most traders fail to achieve consistency even when they have a profitable strategy. Without a system, execution is inconsistent, risk management is emotional, and performance improvement is haphazard.

A complete trading system has seven components: market selection, timeframe hierarchy, entry criteria, exit criteria, position sizing rules, trade management rules, and performance review process.`,
      },
      {
        title: "Defining Your Edge",
        body: `An edge is a statistical advantage — a set of conditions under which your trades win more than they lose, or win by enough to be profitable even with a sub-50% win rate. Without a defined edge, you are gambling. With a defined edge, you are running a business.

Finding your edge requires honest backtesting. Take your strategy rules and apply them to at least 200 historical trades across different market conditions. Calculate your win rate, average winner, average loser, and profit factor. A profit factor above 1.5 indicates a genuine edge.

Your edge must be specific and rule-based. "I buy when the market looks bullish" is not an edge. "I buy when price rejects a key support level with a bullish engulfing candle on the 4-hour chart, with RSI below 40 and the 50 EMA pointing upward" is an edge — it can be backtested, measured, and refined.`,
      },
      {
        title: "Entry and Exit Rules",
        body: `Your entry rules must answer three questions with complete precision: What market conditions must exist? What trigger signals the entry? What invalidates the setup?

Example entry rules for a trend-following system: Market condition — price must be above the 200 EMA on the daily chart. Setup — price pulls back to the 50 EMA on the 4-hour chart. Trigger — a bullish pin bar or engulfing candle forms at the 50 EMA. Invalidation — if price closes below the 200 EMA on the daily, the trade is off.

Your exit rules must be equally precise. Define your stop loss placement rule, your first take profit target, and your trailing stop rule for the remainder. Write these rules in plain language and test yourself: can you apply them mechanically without any subjective judgment?`,
      },
      {
        title: "Backtesting and Forward Testing",
        body: `Backtesting is the process of applying your trading rules to historical data to measure their performance. It is the only way to know whether your system has a genuine edge before risking real money.

Manual backtesting process: open TradingView, go to the earliest point in your data, and scroll forward one candle at a time. When your entry conditions are met, record the trade. Continue scrolling to see how it plays out. Record every trade in a spreadsheet: date, instrument, direction, entry price, stop loss, take profit, result in R.

After 200+ trades, calculate your statistics. Win rate, average R per trade, maximum consecutive losses, maximum drawdown. Forward test on demo for 1-3 months to confirm the edge holds in current market conditions before going live.`,
      },
      {
        title: "System Maintenance and Evolution",
        body: `Markets evolve. A trading system that worked perfectly in 2020 may underperform in 2024 if market conditions have structurally changed. System maintenance is the ongoing process of monitoring your edge and adapting when necessary.

Review your system performance monthly. Compare your live trading statistics to your backtest baseline. If your win rate has dropped by more than 10 percentage points, or your profit factor has fallen below 1.2, investigate.

The key is to distinguish between normal variance (expected losing streaks within a profitable system) and genuine edge deterioration (the system is no longer working). Normal variance requires patience. Edge deterioration requires adaptation. Always adapt your system based on data and structured analysis — never on emotion after a losing streak.`,
      },
    ],
    keyPoints: [
      "A trading system governs every aspect of your operation, not just entries and exits",
      "Your edge must be specific and rule-based — vague strategies cannot be measured or improved",
      "Backtest at least 200 trades before trading any system with real money",
      "Forward test on demo for 1-3 months to confirm the edge holds in current conditions",
      "Adapt your system based on data and structured analysis, never on emotion",
    ],
  },
];

export const courseStats = {
  totalModules: 27,
  totalPages: 150,
  totalHours: 52,
  level: "Beginner to Advanced",
  instructor: "@riskrightfx",
  price: 297,
  currency: "USD",
};

export const getModuleBySlug = (slug: string): Module | undefined =>
  modules.find((m) => m.slug === slug);

export const getModuleById = (id: number): Module | undefined =>
  modules.find((m) => m.id === id);

/**
 * Display position of a module in the course (1-based, always contiguous).
 *
 * Use this for ANY user-facing module number. `id` is a stable storage key
 * used by progress tracking, notes and quizzes — it is deliberately not
 * sequential, so rendering it directly produces gaps (1, 2, 3, 6, 7 ...).
 */
export function getModuleNumber(id: number): number {
  const idx = modules.findIndex((m) => m.id === id);
  return idx === -1 ? 0 : idx + 1;
}
