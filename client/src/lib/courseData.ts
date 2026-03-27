// ============================================================
// COURSE DATA — RiskRight FX CFD Trading Course
// 19 modules extracted from Canva design (@riskrightfx)
// Design: "Obsidian Gold" — premium finance academy
// ============================================================

export interface Module {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  tag: "Beginner" | "Intermediate" | "Advanced";
  pages: number;
  content: string;
  keyPoints: string[];
  videoUrl?: string;
}

export const modules: Module[] = [
  {
    id: 1,
    slug: "what-are-cfds",
    title: "What Are CFDs?",
    subtitle: "Introduction to Contracts for Difference",
    tag: "Beginner",
    pages: 6,
    videoUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/module01_what_are_cfds_1a0e1bbf.mp4",
    content: `Welcome to the exciting world of CFD trading! Whether you're new to trading or looking to expand your skills, understanding Contracts for Difference (CFDs) is a crucial first step. CFDs are one of the most versatile financial instruments available, offering access to global markets with unique advantages and risks.

A Contract for Difference (CFD) is a financial derivative that allows traders to speculate on the price movement of an asset without ever owning it. Essentially, you're trading on the difference in an asset's price between the moment you open your position (entry) and the moment you close it (exit). If the price moves in your favor, you profit. If it moves against you, you incur a loss.

When you trade a CFD, you enter into an agreement with a broker to exchange the difference in the asset's price. You don't own the underlying asset (e.g., a stock, currency pair, or commodity). Instead, you're speculating on its price movement.

For example, if you believe the price of Apple stock will rise, you can buy a CFD on Apple. If the price increases from $200 to $220, you profit on the $20 difference per share (minus fees). If the price falls to $180, you lose $20 per share.

Key Concept: CFDs are derivatives, meaning their value is derived from the underlying asset's price. This allows for flexibility but also introduces unique risks.

Real-World Example: Imagine you're trading a CFD on gold. Gold's spot price is $1,800 per ounce when you open your position. You buy 10 CFDs (representing 10 ounces). If gold rises to $1,850, your profit is $50 per ounce, or $500 total. If it falls to $1,750, you lose $500. All of this happens without you ever owning physical gold.`,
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
    slug: "platforms-and-brokers",
    title: "Platforms & Brokers",
    subtitle: "Choosing the right tools for your trading journey",
    tag: "Beginner",
    pages: 5,
    content: `Choosing the right broker and trading platform is one of the most important decisions you'll make as a CFD trader. Your broker is your gateway to the markets, and your platform is the tool you'll use every single day.

When selecting a broker, you need to evaluate regulation and safety first. Always trade with a regulated broker. Look for brokers regulated by the FCA (UK), ASIC (Australia), CySEC (Cyprus), or similar reputable bodies. Regulation protects your funds and ensures fair trading conditions.

Spreads and fees are the cost of doing business. Brokers make money through spreads (the difference between buy and sell prices) and sometimes commissions. Tighter spreads mean lower costs for you. Compare spreads on the instruments you plan to trade.

TradingView is the industry-standard charting platform used by professional traders worldwide. It offers advanced charting tools, hundreds of technical indicators, and a social community of traders. You can connect TradingView to most major brokers for direct order execution.

MetaTrader 4 (MT4) and MetaTrader 5 (MT5) are the most widely used trading platforms globally. They offer automated trading capabilities through Expert Advisors (EAs), extensive backtesting tools, and a massive library of custom indicators.`,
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
    slug: "setting-up-to-trade",
    title: "Setting Up to Trade",
    subtitle: "Your workspace, charts, and first trade setup",
    tag: "Beginner",
    pages: 7,
    content: `Before you place your first trade, you need to set up your trading environment properly. A well-organized workspace reduces mistakes and helps you make clearer decisions under pressure.

Your trading workspace should be distraction-free. Whether you trade from a desktop, laptop, or mobile device, ensure your screen is clean, your charts are organized, and you have a clear view of the markets you're watching.

Chart setup is critical. Start with a clean chart — remove all default indicators and start fresh. Add only what you need. A common beginner mistake is cluttering charts with too many indicators, which leads to analysis paralysis. Start with price action and one or two key indicators.

Timeframe selection matters enormously. Different traders use different timeframes. Day traders might use 5-minute or 15-minute charts. Swing traders prefer 4-hour or daily charts. Position traders use weekly charts. Your timeframe should match your trading style and the time you can dedicate to monitoring the markets.

Setting up price alerts is a professional habit. Instead of staring at charts all day, set alerts at key price levels. When price reaches your alert, you review the chart and decide whether to act. This saves time and reduces emotional decision-making.`,
    keyPoints: [
      "Keep your charts clean — less is more",
      "Match your timeframe to your lifestyle and trading style",
      "Set price alerts instead of watching screens all day",
      "Practice on a demo account until your setup feels natural",
      "Document your setup process for consistency",
    ],
  },
  {
    id: 6,
    slug: "strategy-filters",
    title: "Strategy Filters & Market Conditions",
    subtitle: "Reading the market environment before every trade",
    tag: "Intermediate",
    pages: 6,
    content: `Not all market conditions are created equal. One of the most important skills a trader can develop is the ability to identify when the market is favorable for their strategy and when to stay on the sidelines.

Market conditions generally fall into three categories: trending markets, ranging markets, and volatile/news-driven markets. Each requires a different approach.

In a trending market, price makes consistent higher highs and higher lows (uptrend) or lower highs and lower lows (downtrend). Trend-following strategies work best here. You want to trade in the direction of the trend and avoid counter-trend trades.

In a ranging market, price bounces between defined support and resistance levels. Mean-reversion strategies work best. You buy near support and sell near resistance. The key is identifying clear, well-tested levels.

Strategy filters help you avoid low-quality setups. Before entering any trade, run through your filter checklist: Is the trend clear? Is the risk-reward favorable? Is there a catalyst or news event that could invalidate my setup? Am I trading at a key level or in the middle of nowhere?

Market session awareness is crucial for CFD traders. The London and New York sessions overlap (8am–12pm EST) and produce the highest volume and volatility. The Asian session is generally quieter. Knowing when to trade and when to avoid the market is a significant edge.`,
    keyPoints: [
      "Identify market condition before applying any strategy",
      "Trend-following in trending markets, mean-reversion in ranges",
      "Use a pre-trade checklist as a strategy filter",
      "Trade during high-volume sessions for better execution",
      "When in doubt, stay out",
    ],
  },
  {
    id: 7,
    slug: "risk-management",
    title: "Risk Management Essentials",
    subtitle: "The 12% Rule and protecting your capital",
    tag: "Intermediate",
    pages: 8,
    videoUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/module07_risk_management_988b9a0a.mp4",
    content: `Risk management is the single most important skill in trading. Without it, even the best strategy will eventually blow your account. With it, you can survive losing streaks and live to trade another day.

The foundation of risk management is position sizing. Never risk more than 1-2% of your trading account on a single trade. This is the golden rule. If you have a $10,000 account and risk 1% per trade, you can lose 50 consecutive trades before losing half your account. That gives you enormous room to learn and improve.

The 12% Rule is a portfolio-level risk management framework. It states that your total open risk across all positions should never exceed 12% of your account at any time. This prevents catastrophic losses from correlated positions all moving against you simultaneously.

Stop losses are non-negotiable. Every trade must have a stop loss placed before you enter. Your stop loss should be placed at a logical level — beyond a key support/resistance level, not just at a round number. Never move your stop loss further away from your entry to avoid being stopped out.

Risk-reward ratio is how you stay profitable even when you're wrong more than you're right. If you aim for a minimum 1:2 risk-reward ratio, you only need to be right 34% of the time to be profitable. Most professional traders target 1:3 or better.

Drawdown management is about protecting your psychology as much as your capital. If you lose 3 trades in a row, reduce your position size by 50%. If you lose 5 in a row, stop trading and review your process.`,
    keyPoints: [
      "Never risk more than 1-2% per trade",
      "Total open risk should not exceed 12% of account (The 12% Rule)",
      "Always set a stop loss before entering a trade",
      "Target minimum 1:2 risk-reward ratio",
      "Reduce size after consecutive losses",
    ],
  },
  {
    id: 8,
    slug: "psychology-and-prop-firms",
    title: "Psychology & Prop Firms",
    subtitle: "The trader's mindset and funded account pathways",
    tag: "Intermediate",
    pages: 7,
    content: `Trading is 80% psychology and 20% strategy. You can have the best system in the world, but if you can't control your emotions, you will fail. This module covers the mental game of trading and how to develop the discipline of a professional.

The two most destructive emotions in trading are fear and greed. Fear causes you to cut winners too early, miss valid setups, and freeze when you should act. Greed causes you to hold losers too long, overtrade, and take excessive risk. Recognizing these emotions in real-time is the first step to controlling them.

Discipline is doing what your trading plan says, even when it feels wrong. The market will constantly test your conviction. Prices will move against you right after you enter. You'll miss trades that would have been winners. The trader who follows their plan consistently will outperform the trader who trades on feelings every time.

Prop firms (proprietary trading firms) offer a pathway to trading with significant capital without risking your own money. Firms like FTMO, The Funded Trader, and MyForexFunds provide traders with accounts ranging from $10,000 to $200,000+ after passing an evaluation challenge.

The evaluation typically involves hitting a profit target (usually 8-10%) while staying within daily and maximum drawdown limits. If you pass, you receive a funded account and keep 70-90% of the profits you generate.

Prop firm trading requires exceptional discipline because the rules are strict. One emotional trade that violates the drawdown rules can cost you the entire funded account.`,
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
    slug: "backtesting-and-journaling",
    title: "Backtesting & Journaling",
    subtitle: "Validating your edge and tracking your growth",
    tag: "Intermediate",
    pages: 6,
    content: `Before risking real money on any strategy, you must prove it has a statistical edge through backtesting. Backtesting is the process of applying your trading rules to historical price data to see how the strategy would have performed.

Manual backtesting involves going through historical charts bar by bar and recording every trade your strategy would have taken. While time-consuming, this process builds deep familiarity with your strategy and helps you develop pattern recognition.

When backtesting, record every trade: entry price, stop loss, take profit, outcome (win/loss), risk-reward ratio, and any notes about the setup quality. After 100+ trades, calculate your win rate, average risk-reward, and expectancy. Expectancy = (Win Rate × Average Win) - (Loss Rate × Average Loss).

A trading journal is your most valuable tool for improvement. Every professional trader keeps a journal. It should record not just the numbers, but your emotional state, your reasoning for entering, and your post-trade review.

Review your journal weekly. Look for patterns: Are you losing money at specific times of day? On specific instruments? After a certain number of consecutive wins? These patterns reveal your weaknesses and guide your improvement.

The Pre-Trade Checklist is your quality filter. Before every trade, run through: Is this setup aligned with my strategy? Is the risk-reward at least 1:2? Have I placed my stop loss? Am I trading because of a valid signal or because I'm bored/emotional?`,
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
    slug: "trading-routine",
    title: "Building Your Trading Routine",
    subtitle: "Structure that creates consistent performance",
    tag: "Intermediate",
    pages: 5,
    content: `A winning strategy is only as good as the routine that executes it. Professional traders don't just trade — they follow a structured daily routine that prepares them mentally, keeps them informed, and ensures they're making decisions from a place of clarity rather than reaction.

Your morning routine sets the tone for the entire trading day. Start with a market overview: check major economic news releases scheduled for the day, review overnight price action on your key instruments, and identify the key levels you'll be watching.

The pre-market analysis session (30-60 minutes before your trading session begins) is where you do your real work. Mark up your charts, identify potential setups, set price alerts, and write down your trading plan for the day. This prevents reactive, impulsive trading.

During the trading session, your job is execution, not analysis. If a setup meets your criteria, you take it. If it doesn't, you wait. Avoid the temptation to "force" trades when the market isn't giving you clear signals.

The post-market review is where growth happens. After the session, review every trade you took and every setup you missed. Update your journal. Ask yourself: Did I follow my plan? What could I have done better? What did I do well?

Weekly reviews are equally important. Every weekend, review your week's performance, update your statistics, and set your focus areas for the coming week.`,
    keyPoints: [
      "Follow a structured pre-market routine every day",
      "Do your analysis before the session, not during it",
      "During the session: execute your plan, don't create a new one",
      "Post-market review is where real improvement happens",
      "Weekly reviews keep you accountable and progressing",
    ],
  },
  {
    id: 11,
    slug: "live-trade-examples",
    title: "Live Trade Examples",
    subtitle: "Real setups, real decisions, real outcomes",
    tag: "Intermediate",
    pages: 8,
    content: `Theory without application is incomplete. In this module, we walk through real trade examples taken from live markets, demonstrating how the concepts from previous modules come together in actual trading decisions.

Each trade example follows the same structure: market context (what was the overall trend?), setup identification (what pattern or signal triggered the trade?), entry criteria (exactly what conditions were met?), risk management (where was the stop loss and why?), and outcome (what happened and what can we learn?).

Trade Example 1 — EUR/USD Long Setup: The daily chart showed a clear uptrend with price pulling back to a key support level at a previous resistance-turned-support zone. The 4-hour chart confirmed a bullish engulfing candle at this level. Entry was taken at the open of the next candle, stop loss placed below the swing low, target at the previous high. Result: 1:3 risk-reward achieved.

Trade Example 2 — Gold Short Setup: Gold had been in a strong uptrend but showed signs of exhaustion at a key psychological resistance level ($2,000). A bearish pin bar formed on the daily chart. Entry on the break of the pin bar low, stop above the pin bar high, target at the next major support level. Result: Stopped out for a 1R loss — a reminder that even high-quality setups fail.

The key lesson from studying live trades is that the quality of your decision-making process matters more than the outcome of any single trade. A well-executed trade that loses money is still a good trade. A poorly executed trade that wins is still a bad trade.`,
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
    slug: "trading-plan",
    title: "Build Your Trading Plan",
    subtitle: "Your personal blueprint for consistent trading",
    tag: "Intermediate",
    pages: 6,
    content: `A goal without a plan is just a wish. Your trading plan is the document that transforms your trading from gambling into a professional business. It defines who you are as a trader, what you trade, when you trade, and how you manage risk.

Your trading plan should cover: your trading style (day trader, swing trader, position trader), the markets you trade (forex, indices, commodities, stocks), your timeframes, your strategy rules (exact entry and exit criteria), your risk management rules (position sizing, maximum daily loss, maximum drawdown), and your performance review process.

The strategy section is the heart of your plan. Write out your entry criteria in such specific terms that another trader could follow them exactly. Vague rules like "buy when the trend is up" are useless. Specific rules like "enter long when price closes above the 20 EMA on the 4-hour chart, with RSI above 50, at a key support level, with a minimum 1:2 risk-reward" are actionable.

Your maximum daily loss rule is critical. Define the maximum amount you're willing to lose in a single day. Once you hit that number, you stop trading for the day. This prevents the catastrophic "revenge trading" spiral where one bad day turns into a blown account.

Review and update your trading plan quarterly. As you gain experience, your plan will evolve. What works for a beginner may not be optimal for an intermediate trader. Your plan should grow with you.`,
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
    slug: "tools-of-the-trade",
    title: "Tools of the Trade",
    subtitle: "Professional resources every serious trader needs",
    tag: "Intermediate",
    pages: 5,
    content: `A pro is only as good as their tools. In this module, we cover the essential tools that professional CFD traders use to gain an edge, stay informed, and execute with precision.

TradingView is the centerpiece of any trader's toolkit. Beyond charting, it offers an economic calendar, news feed, screener, and the ability to write and share custom indicators using Pine Script. The premium plans unlock additional features like multiple chart layouts and more indicators per chart.

The Economic Calendar is essential for fundamental awareness. Sites like Forexfactory.com and Investing.com provide comprehensive economic calendars showing upcoming news events, their expected impact, and historical data. High-impact events (marked in red) can cause significant volatility and should be treated with caution.

A Position Size Calculator ensures you never risk more than your defined percentage per trade. You input your account size, risk percentage, entry price, and stop loss level, and it calculates the exact lot size or number of contracts to trade. Never calculate this in your head.

Correlation tools help you avoid doubling up on risk. If you're long EUR/USD and long GBP/USD simultaneously, you're essentially taking the same trade twice because these pairs are highly correlated. Understanding correlation prevents unintended overexposure.

A trading journal app (Edgewonk, TraderSync, or even a simple spreadsheet) is non-negotiable for serious traders. The data you collect in your journal is the raw material for continuous improvement.`,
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
    slug: "mastering-trade-reviews",
    title: "Mastering Trade Reviews",
    subtitle: "Experience is only the best teacher if you reflect on it",
    tag: "Advanced",
    pages: 5,
    content: `Experience isn't the best teacher. Reflected experience is. Many traders have years of experience but make the same mistakes repeatedly because they never systematically review their performance.

A trade review is not just looking at whether you won or lost. It's a deep analysis of your decision-making process, your emotional state, your adherence to your plan, and the quality of the setup.

For every trade, ask: Was this setup in my trading plan? Did I follow my entry rules exactly? Was my stop loss placed at a logical level? Did I move my stop loss (and why)? Did I exit according to my plan or did I exit early/late due to emotion? What would I do differently?

Grade your trades on a scale of A, B, C, D. An A trade is a perfect execution of your plan. A B trade is good but with minor deviations. A C trade is a marginal setup. A D trade is a violation of your rules. Your goal is to only take A and B trades and eliminate C and D trades entirely.

Monthly performance reviews should analyze your statistics: win rate, average risk-reward, expectancy, maximum drawdown, profit factor. Compare these to your targets. If your win rate is dropping, are you taking lower-quality setups? If your average risk-reward is shrinking, are you cutting winners too early?

The traders who improve fastest are those who review most diligently. Set aside dedicated time each week for trade review — treat it as seriously as the trading itself.`,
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
    slug: "risk-psychology-advanced",
    title: "Risk Psychology (Advanced)",
    subtitle: "The mental edge that separates professionals from amateurs",
    tag: "Advanced",
    pages: 6,
    content: `Most traders don't have a strategy problem. They have a psychology problem. They know what they should do, but they can't make themselves do it consistently. This module addresses the deep psychological patterns that sabotage traders.

Loss aversion is the most powerful force in trading psychology. Research shows that the pain of losing $100 is psychologically twice as powerful as the pleasure of gaining $100. This causes traders to hold losing trades too long (hoping they'll come back) and cut winning trades too early (locking in the pleasure of a win before it disappears).

Overconfidence bias typically strikes after a winning streak. After 5 consecutive winning trades, many traders start to believe they've "figured out" the market. They increase position sizes, take lower-quality setups, and eventually give back all their gains in a single overconfident trade.

The gambler's fallacy is the belief that after a series of losses, a win is "due." In trading, each trade is independent. A losing streak does not make the next trade more likely to win. Recognizing this fallacy prevents you from doubling down after losses.

Developing emotional resilience requires deliberate practice. Meditation, journaling, and physical exercise are not soft suggestions — they are performance tools. Professional traders treat their mental health with the same seriousness as their technical skills.

The concept of process detachment is powerful: focus entirely on executing your process correctly, and detach from the outcome of any individual trade. If you execute your process correctly, the results will take care of themselves over a large sample of trades.`,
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
    slug: "advanced-technical-patterns",
    title: "Advanced Technical Patterns",
    subtitle: "Structure first. Patterns second.",
    tag: "Advanced",
    pages: 7,
    content: `Structure first. Patterns second. Before you can reliably trade technical patterns, you must understand the market structure they form within. A head and shoulders pattern in a strong uptrend is far less reliable than the same pattern at a major resistance level after an extended move.

Market structure is the foundation. Higher highs and higher lows define an uptrend. Lower highs and lower lows define a downtrend. When structure breaks — when price fails to make a new high in an uptrend, for example — it's the first warning sign of a potential reversal.

Advanced candlestick patterns go beyond the basics. The Engulfing pattern, Pin Bar (Hammer/Shooting Star), Inside Bar, and Fakey pattern are the core patterns used by professional price action traders. Each pattern tells a story about the battle between buyers and sellers.

Harmonic patterns (Gartley, Butterfly, Bat, Crab) are advanced geometric patterns based on Fibonacci ratios. They identify high-probability reversal zones with precise entry, stop, and target levels. While complex to identify manually, they offer excellent risk-reward when properly executed.

Multi-timeframe confluence is the art of aligning signals across multiple timeframes. A bullish signal on the daily chart that aligns with a bullish signal on the 4-hour chart that aligns with a bullish signal on the 1-hour chart creates a high-confluence setup with a much higher probability of success than any single timeframe signal alone.

Volume analysis adds another dimension to pattern trading. A breakout accompanied by high volume is far more reliable than a breakout on low volume. Volume confirms the conviction behind price movement.`,
    keyPoints: [
      "Always analyze market structure before looking for patterns",
      "Master the core price action patterns: Engulfing, Pin Bar, Inside Bar",
      "Harmonic patterns offer precise entry/stop/target levels",
      "Multi-timeframe confluence dramatically increases setup quality",
      "Volume confirms the conviction behind price moves",
    ],
  },
  {
    id: 17,
    slug: "smart-money-concepts",
    videoUrl: "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/module17_smart_money_concepts_08aac286.mp4",
    title: "Smart Money Concepts",
    subtitle: "Understanding institutional order flow",
    tag: "Advanced",
    pages: 8,
    content: `Smart Money Concepts (SMC) is a framework for understanding how institutional traders — banks, hedge funds, and market makers — operate in the market. The premise is that retail traders consistently lose because they trade against institutional order flow, not with it.

The key insight of SMC is that institutions cannot fill their massive orders at a single price. They need liquidity — they need retail traders on the other side of their trades. Understanding where institutions hunt for liquidity gives you a significant edge.

Order blocks are the foundation of SMC. An order block is the last bullish or bearish candle before a significant move in the opposite direction. It represents the area where institutional orders were placed. When price returns to an order block, it often finds strong support or resistance because institutions defend their positions.

Fair Value Gaps (FVGs) are price inefficiencies created when price moves so quickly that it leaves a "gap" in the market. These gaps act as magnets — price tends to return to fill them. Identifying FVGs on higher timeframes and waiting for price to return to them creates high-probability entry opportunities.

Liquidity sweeps are one of the most powerful concepts in SMC. Institutions deliberately push price beyond obvious support/resistance levels (where retail stop losses cluster) to trigger those stops and fill their own orders. After the sweep, price reverses sharply. Trading the reversal after a liquidity sweep is a core SMC strategy.

Break of Structure (BOS) and Change of Character (CHoCH) are SMC terms for identifying trend changes. A BOS confirms the existing trend. A CHoCH signals a potential reversal. Understanding the difference helps you stay on the right side of the market.`,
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
    slug: "developing-trader-intuition",
    title: "Developing Trader Intuition",
    subtitle: "The edge beyond the edge",
    tag: "Advanced",
    pages: 5,
    content: `The Edge Beyond the Edge. After mastering the technical and psychological aspects of trading, the most experienced traders develop something that can't be taught directly — intuition. This is the ability to read market conditions and make high-quality decisions faster than conscious analysis allows.

Trader intuition is not mystical. It's the result of thousands of hours of deliberate practice, deep pattern recognition built through extensive screen time, and a thorough understanding of market mechanics. It's what allows an experienced trader to look at a chart and immediately sense whether the setup is "clean" or "messy."

Developing intuition requires deliberate practice — not just passive screen time. Deliberate practice means actively testing your pattern recognition, reviewing your errors, and pushing yourself to recognize patterns in new contexts. Simply watching charts for hours without active engagement builds very little intuition.

The concept of "reading the tape" — observing the speed and rhythm of price movement, the size of candles, the behavior at key levels — is a form of intuition that develops over time. Fast, decisive moves through levels signal strong conviction. Slow, grinding moves signal uncertainty.

Intuition should complement your rules-based system, not replace it. Use intuition to filter out technically valid setups that "feel wrong" and to add conviction to setups that "feel right." Never use intuition as an excuse to break your rules.

The path to intuition is simple but not easy: trade consistently, review diligently, and be patient. Most traders develop meaningful intuition after 2-3 years of serious, focused practice.`,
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
    slug: "data-driven-trader",
    title: "The Data-Driven Trader",
    subtitle: "Using statistics to optimize your performance",
    tag: "Advanced",
    pages: 6,
    content: `The best traders treat their trading like a business, and every business runs on data. The data-driven trader doesn't rely on feelings or memories to assess their performance — they rely on statistics.

Your core trading statistics should include: win rate (percentage of trades that are profitable), average risk-reward ratio (average winner size divided by average loser size), expectancy (the average amount you expect to make per dollar risked), profit factor (gross profit divided by gross loss), and maximum drawdown (the largest peak-to-trough decline in your account).

Expectancy is the most important statistic. A positive expectancy means your strategy makes money over a large sample of trades. A negative expectancy means it loses money, regardless of how good individual trades feel. Calculate your expectancy regularly and use it as your north star.

Statistical significance matters. You cannot draw meaningful conclusions from 10 or 20 trades. You need at least 100 trades to have a statistically meaningful sample. This is why backtesting over hundreds of historical trades is so important before going live.

A/B testing your strategy involves making one change at a time and measuring the impact on your statistics. If you change your entry criteria, your stop placement, and your target simultaneously, you won't know which change improved or hurt your performance. Change one variable at a time.

Data visualization helps you spot patterns that raw numbers hide. Chart your equity curve — it should be a smooth, upward-sloping line with shallow drawdowns. A jagged, volatile equity curve indicates inconsistent execution. A long flat period followed by a sharp rise indicates you're only profitable in specific market conditions.`,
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
    slug: "trading-as-a-business",
    title: "Trading as a Business",
    subtitle: "Building a sustainable, professional trading operation",
    tag: "Advanced",
    pages: 5,
    content: `The traders who succeed long-term are those who treat trading as a business, not a hobby. This means having a business plan, managing expenses, tracking performance, paying taxes, and continuously investing in their education and tools.

Your trading business plan should define your goals (income targets, account growth targets), your strategy (what you trade and how), your risk management framework, your capital requirements, and your timeline for reaching profitability.

Accounting and tax considerations are often overlooked by new traders. In most jurisdictions, trading profits are taxable. Keep meticulous records of every trade, including entry date, exit date, profit/loss, and fees paid. Consult a tax professional who specializes in trading income.

Continuous education is a business expense. The markets evolve, new strategies emerge, and the best traders never stop learning. Budget for books, courses, mentorship, and trading tools. The return on investment for quality education far exceeds the cost.

Scaling your trading business follows a natural progression: start small, prove your edge, increase position sizes gradually, and eventually explore prop firm funding or investor capital to accelerate growth. Never scale faster than your psychology can handle.

The mindset shift from "trader" to "trading business owner" is profound. A business owner thinks about systems, processes, and long-term sustainability. A gambler thinks about the next trade. Which one do you want to be?`,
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
    slug: "macro-awareness",
    title: "Macro Awareness & News Trading",
    subtitle: "Understanding the big picture that moves markets",
    tag: "Advanced",
    pages: 6,
    content: `Every price movement in the financial markets is ultimately driven by the flow of money between asset classes, countries, and sectors. Macro awareness is the ability to understand these large-scale forces and use them to inform your trading decisions.

Central bank policy is the most powerful driver of financial markets. When the Federal Reserve raises interest rates, the US dollar typically strengthens, bond prices fall, and growth stocks come under pressure. When central banks cut rates, the opposite tends to occur. Following central bank communications (FOMC statements, press conferences, meeting minutes) gives you a significant fundamental edge.

The economic calendar is your macro awareness tool. Key economic releases include: Non-Farm Payrolls (NFP) — the most important monthly US economic release, Consumer Price Index (CPI) — the primary inflation measure, GDP growth rates, Retail Sales, and PMI data. These releases can cause significant volatility and trend changes.

News trading strategies involve positioning before or after major economic releases. Before-release trading (fading the expected move) is extremely high risk and not recommended for most traders. After-release trading (trading the reaction) is more reliable — wait for the initial volatility to settle, then trade the established direction.

Geopolitical events — elections, wars, trade disputes, sanctions — can cause sudden, sharp moves in specific markets. Safe-haven assets (gold, Japanese yen, Swiss franc) tend to rise during periods of geopolitical uncertainty. Risk assets (stocks, commodity currencies) tend to fall.

The intermarket relationships between asset classes provide powerful confirmation signals. When stocks are rising and gold is falling, the market is in "risk-on" mode. When stocks are falling and gold is rising, the market is in "risk-off" mode. Aligning your trades with the prevailing risk sentiment improves your probability of success.`,
    keyPoints: [
      "Central bank policy is the most powerful market driver",
      "Follow the economic calendar for key data releases",
      "Trade the reaction to news, not the anticipation",
      "Safe-haven assets rise during geopolitical uncertainty",
      "Use intermarket relationships to confirm your directional bias",
    ],
  },
];

export const courseStats = {
  totalModules: 19,
  totalPages: 120,
  totalHours: 40,
  level: "Beginner to Advanced",
  instructor: "@riskrightfx",
  price: 297,
  currency: "USD",
};

export const getModuleBySlug = (slug: string): Module | undefined =>
  modules.find((m) => m.slug === slug);

export const getModuleById = (id: number): Module | undefined =>
  modules.find((m) => m.id === id);
