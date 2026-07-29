// ============================================================
// QUIZ DATA — RiskRight FX CFD Trading Course
// 3–5 questions per module, multiple choice with one correct answer
//
// REMAPPED against the master curriculum.
// Previously the quiz numbering came from an earlier course structure,
// so several quizzes tested content the matching module never taught
// (e.g. old quiz 6 asked about moving averages and RSI while module 6
// teaches Strategy Filters). Quizzes are now matched to module content.
//
// Quizzes with no current module are preserved in `quizBank` below
// rather than deleted — they belong to modules and masterclasses that
// are on the roadmap but not yet built.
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

export interface BankedQuiz {
  topic: string;
  destination: string;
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
            }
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
            }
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
            }
    ],
  },
  {
    moduleId: 6,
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
            }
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
            }
    ],
  },
  {
    moduleId: 8,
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
            }
    ],
  },
  {
    moduleId: 9,
    questions: [
      {
              question: "What is the minimum number of trades recommended for a statistically valid backtest?",
              options: ["10 trades", "50 trades", "100-200 trades", "500 trades"],
              correctIndex: 2,
              explanation: "A minimum of 100-200 trades is needed for statistical significance. Fewer trades means results could be due to luck rather than a genuine edge.",
            },
      {
              question: "What is the purpose of forward testing after backtesting?",
              options: ["To make money faster", "To validate the strategy on live unseen market data in real-time", "To replace the backtest", "To test on a different asset class"],
              correctIndex: 1,
              explanation: "Forward testing validates that the edge identified in backtesting holds up on live, unseen market data — confirming the strategy isn't just curve-fitted to historical data.",
            },
      {
              question: "What does a win rate of 40% with a 2.5R average winner mean for your edge?",
              options: ["The strategy is losing money", "The strategy is break-even", "The strategy has a positive expectancy", "The strategy needs more trades"],
              correctIndex: 2,
              explanation: "Expectancy = (Win Rate × Avg Win) - (Loss Rate × Avg Loss). At 40% win rate with 2.5R winners: (0.4 × 2.5) - (0.6 × 1) = 1.0 - 0.6 = +0.4R per trade. Positive expectancy.",
            },
      {
              question: "What is curve-fitting in backtesting?",
              options: ["Drawing trend lines on a chart", "Over-optimising a strategy to fit historical data so well it fails on new data", "Testing on multiple timeframes", "Adjusting position size"],
              correctIndex: 1,
              explanation: "Curve-fitting is when you over-optimise your strategy parameters to historical data. The strategy looks perfect in the backtest but fails in live trading because it was built around past noise, not a real edge.",
            },
      {
              question: "What should you record in a trading journal?",
              options: ["Only winning trades", "Entry price only", "Entry, exit, setup type, emotional state, and post-trade review", "Just the profit or loss"],
              correctIndex: 2,
              explanation: "A complete journal records entry/exit, setup type, emotional state, and post-trade review. This data lets you identify patterns in both your strategy performance and psychological tendencies.",
            }
    ],
  },
  {
    moduleId: 10,
    questions: [
      {
        question: "What is the main argument for having a fixed trading routine?",
        options: ["It guarantees profitable trades", "Consistency reduces emotional decision-making and protects your edge", "It shortens your screen time", "It is required by most brokers"],
        correctIndex: 1,
        explanation: "Great trades come from preparation, not luck. Routine keeps you focused and removes discretion at the moments you handle worst.",
      },
      {
        question: "What should you check before scanning for setups?",
        options: ["Your account balance", "Overall market bias and any scheduled news", "Yesterday's profit and loss", "Social media sentiment"],
        correctIndex: 1,
        explanation: "Establish the environment first — bias and event risk — then look for setups that fit it.",
      },
      {
        question: "What does the module recommend after placing your trades?",
        options: ["Monitor every tick until close", "Log the trade and walk away until needed", "Add to the position if it moves in your favour", "Immediately look for the next setup"],
        correctIndex: 1,
        explanation: "Set alerts, log the trade, and stop watching. Overmonitoring is how planned trades become emotional ones.",
      },
      {
        question: "Why does the post-market review matter?",
        options: ["It satisfies tax requirements", "It converts each session into evaluated experience rather than just experience", "It improves your broker's execution", "It is needed to claim prop firm payouts"],
        correctIndex: 1,
        explanation: "You do not improve from experience. You improve from evaluated experience.",
      }
    ],
  },
  {
    moduleId: 11,
    questions: [
      {
        question: "What is the purpose of studying annotated trade examples?",
        options: ["To copy the exact entries in live markets", "To see how strategy and discipline combine in real conditions, including losses", "To find the highest win-rate setup", "To identify which broker fills fastest"],
        correctIndex: 1,
        explanation: "Examples show the process working — and failing — in real time. Losing examples teach more than winning ones.",
      },
      {
        question: "In the breakout example, what did waiting for the candle close achieve?",
        options: ["A tighter spread", "It avoided an early entry on an unconfirmed break", "A larger position size", "Lower commission"],
        correctIndex: 1,
        explanation: "Waiting for confirmation rather than entering on the initial break is what separated the winning example from the losing one.",
      },
      {
        question: "In the failed reversal example, what was the stated lesson?",
        options: ["Never trade reversals", "Add an extra filter during volatile hours", "Widen the stop loss next time", "Trade a smaller timeframe"],
        correctIndex: 1,
        explanation: "The trade was entered without full confirmation and a news release caused a spike. The fix is a volatility filter, not abandoning the setup.",
      },
      {
        question: "What should you build from your own trades over time?",
        options: ["A social media following", "A personal trade library of annotated setups", "A list of brokers to avoid", "An automated trading bot"],
        correctIndex: 1,
        explanation: "Your own annotated examples become the reference library that trains pattern recognition faster than any course.",
      }
    ],
  },
  {
    moduleId: 12,
    questions: [
      {
        question: "What does a complete trading plan need to cover?",
        options: ["Entry signals only", "Objectives, strategy, risk, psychology and review process", "Broker details and account numbers", "A profit target for each month"],
        correctIndex: 1,
        explanation: "A plan covering only entries leaves out everything that actually determines the outcome.",
      },
      {
        question: "How should success be measured in a trading plan?",
        options: ["Total profit alone", "By consistency and risk-adjusted return, not just percentage gain", "By number of trades taken", "By win rate alone"],
        correctIndex: 1,
        explanation: "Measuring only profit rewards luck. Consistency and risk-adjusted return reward process.",
      },
      {
        question: "What is the purpose of defining trade filters in your plan?",
        options: ["To increase the number of trades", "To specify conditions under which you will not trade", "To reduce broker fees", "To satisfy regulatory requirements"],
        correctIndex: 1,
        explanation: "Filters define when to stay out — avoiding news, avoiding ranges, restricting sessions. Knowing when not to trade is part of the edge.",
      },
      {
        question: "What is a commitment statement in a trading plan?",
        options: ["A legal document for your broker", "A written personal commitment to trading with structure and respect for risk", "A profit guarantee", "A record of your deposits"],
        correctIndex: 1,
        explanation: "Writing the commitment down makes it something you can be held to — by yourself, on the days it matters.",
      }
    ],
  },
  {
    moduleId: 13,
    questions: [
      {
        question: "What is the main risk when assembling a trading toolkit?",
        options: ["Tools are too expensive", "Too many tools create overwhelm rather than clarity", "Tools slow down execution", "Brokers restrict third-party tools"],
        correctIndex: 1,
        explanation: "Choose a few high-leverage tools and stick with them. Overwhelm is the failure mode, not lack of options.",
      },
      {
        question: "What does a position size calculator do?",
        options: ["Predicts the direction of the next move", "Converts account size, risk percentage and stop distance into a correct lot size", "Sets your take profit automatically", "Tracks your broker's spread"],
        correctIndex: 1,
        explanation: "It is what makes consistent risk per trade possible rather than approximate.",
      },
      {
        question: "Why use price alerts rather than watching charts continuously?",
        options: ["Alerts are more accurate than charts", "They let you step away without missing setups, reducing screen fatigue", "They execute trades automatically", "They reduce spread costs"],
        correctIndex: 1,
        explanation: "Alerts protect your attention. Staring at charts all day degrades the decision quality you need at the moment of entry.",
      },
      {
        question: "What is an economic calendar used for?",
        options: ["Tracking your trade history", "Knowing when high-impact news may disrupt setups", "Calculating position size", "Recording your emotional state"],
        correctIndex: 1,
        explanation: "It tells you when scheduled volatility is coming so you can plan around it rather than be surprised by it.",
      }
    ],
  },
  {
    moduleId: 14,
    questions: [
      {
        question: "What distinguishes a trade review from a trade log?",
        options: ["A review is longer", "A review evaluates the decision, not just the result", "A review is required by prop firms", "There is no difference"],
        correctIndex: 1,
        explanation: "Logging records what happened. Reviewing asks whether the decision was correct regardless of how it turned out.",
      },
      {
        question: "Why include both pre-trade and post-trade screenshots?",
        options: ["To share on social media", "To compare what you saw with how it actually played out", "To prove trades to your broker", "To calculate commission"],
        correctIndex: 1,
        explanation: "The comparison makes patterns obvious — you quickly see what you consistently see correctly and what you consistently misread.",
      },
      {
        question: "What should a weekly or monthly review look at?",
        options: ["Only your total profit", "Trade count, win rate, average risk-reward and recurring mistakes", "The performance of other traders", "News you missed"],
        correctIndex: 1,
        explanation: "Zooming out to aggregate numbers reveals patterns invisible at the level of individual trades.",
      },
      {
        question: "Can a trade be well-executed and still lose?",
        options: ["No — losses always indicate a mistake", "Yes, and grading execution separately from outcome is the point of reviewing", "Only in volatile markets", "Only on prop firm accounts"],
        correctIndex: 1,
        explanation: "Grading process separately from outcome is what stops you abandoning a good system after normal losses.",
      }
    ],
  },
  {
    moduleId: 15,
    questions: [
      {
        question: "What is the purpose of a pre-trade ritual?",
        options: ["To predict market direction", "To enter a focused, neutral state before executing", "To satisfy prop firm rules", "To reduce spread costs"],
        correctIndex: 1,
        explanation: "Breathing drills, checklists and posture resets train your brain into a consistent state before decisions are made.",
      },
      {
        question: "What kind of daily goal does the module recommend?",
        options: ["A fixed profit target such as 500 dollars", "Process goals — follow the plan, stick to size, take one or two structured trades", "Maximum number of trades possible", "Beating yesterday's return"],
        correctIndex: 1,
        explanation: "Outcome goals push you into forcing trades. Process goals are fully within your control.",
      },
      {
        question: "Why practise deliberately in discomfort?",
        options: ["To build tolerance for larger losses", "Because risk control is a mental muscle that grows through controlled exposure", "To impress other traders", "To qualify for higher leverage"],
        correctIndex: 1,
        explanation: "Using demo or small size to build execution discipline, and reviewing losing trades without flinching, trains the response you need under real pressure.",
      },
      {
        question: "What should a risk psychology tracker record?",
        options: ["Only your profit and loss", "The emotional trigger, the mistake it caused, and your correction", "Broker spreads by session", "Market news headlines"],
        correctIndex: 1,
        explanation: "Mapping trigger to mistake to correction is what turns a recurring emotional pattern into something you can actually fix.",
      }
    ],
  },
  {
    moduleId: 16,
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
            }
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
            }
    ],
  },
  {
    moduleId: 18,
    questions: [
      {
        question: "What is trader intuition, correctly defined?",
        options: ["Guessing based on a hunch", "Rapid pattern recognition built from deep, reviewed experience", "A form of technical analysis", "Following other traders' calls"],
        correctIndex: 1,
        explanation: "It is your brain processing complex information faster than conscious thought — earned through reps, not felt spontaneously.",
      },
      {
        question: "Which three pillars build trader intuition?",
        options: ["Speed, leverage, capital", "Reps, review and reflection", "Indicators, alerts, automation", "Mentorship, funding, scale"],
        correctIndex: 1,
        explanation: "Exposure to many setups, deliberate weekly review, and journaling that captures your thinking before and after.",
      },
      {
        question: "Why tag trades as mechanical versus intuitive?",
        options: ["To satisfy tax reporting", "To track over time which actually performs better for you", "To decide position size", "To rank setups by difficulty"],
        correctIndex: 1,
        explanation: "Tagging turns a vague sense that you have good instincts into data that either supports it or does not.",
      },
      {
        question: "What is the correct relationship between discipline and intuition?",
        options: ["Intuition replaces discipline once you are experienced", "Discipline builds the system; intuition refines it", "They are unrelated", "Intuition should override the plan when strong"],
        correctIndex: 1,
        explanation: "Intuition is an enhancement layered on a disciplined system, never a substitute for one.",
      }
    ],
  },
  {
    moduleId: 19,
    questions: [
      {
        question: "What is expectancy in trading?",
        options: ["Your expected win rate", "(Win% x average win) minus (Loss% x average loss) — the average result per trade", "The number of trades per month", "Your broker's expected spread"],
        correctIndex: 1,
        explanation: "Expectancy is the true measure of edge. It tells you what you make on average per trade regardless of win rate.",
      },
      {
        question: "Is a 40% win rate acceptable?",
        options: ["No — anything under 50% is unprofitable", "Yes, if the reward-to-risk is high enough, such as 1:3 or better", "Only for scalpers", "Only on demo accounts"],
        correctIndex: 1,
        explanation: "A 40% win rate with 1:3 reward-to-risk is strongly profitable. Win rate in isolation says nothing.",
      },
      {
        question: "What does setup tagging allow you to do?",
        options: ["Reduce commission", "Identify which specific patterns are actually carrying your performance", "Automate your entries", "Increase leverage safely"],
        correctIndex: 1,
        explanation: "Labelling every trade by type reveals that performance is usually concentrated in one or two setups — and that others lose money.",
      },
      {
        question: "What should you look for in an equity curve?",
        options: ["Only the final balance", "Drawdown depth, recovery speed and whether outliers are skewing the stats", "The steepest section", "The number of data points"],
        correctIndex: 1,
        explanation: "A curve carried by one enormous winner is a very different system from one with steady accumulation, even at identical returns.",
      }
    ],
  },
  {
    moduleId: 20,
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
            }
    ],
  },
  {
    moduleId: 21,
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
            }
    ],
  },
  {
    moduleId: 22,
    questions: [
      {
              question: "What does the Depth of Market (DOM) show?",
              options: ["Historical price data", "Pending buy and sell orders at different price levels", "The trend direction", "Volume over time"],
              correctIndex: 1,
              explanation: "The DOM (also called the order book) shows all pending limit buy and sell orders stacked at different price levels, giving you visibility into where institutional orders are sitting.",
            },
      {
              question: "What does a large cluster of buy orders below the current price indicate?",
              options: ["Price will definitely fall to that level", "There is significant support at that level — institutions are defending it", "The market is about to reverse", "Volume is low"],
              correctIndex: 1,
              explanation: "A large cluster of buy orders below price represents institutional support. Price often bounces from these levels as the orders absorb selling pressure.",
            },
      {
              question: "What is a footprint chart used for?",
              options: ["Showing candlestick patterns", "Displaying buy and sell volume at each price level within a candle", "Tracking news events", "Drawing Fibonacci levels"],
              correctIndex: 1,
              explanation: "Footprint charts show the actual buy and sell volume transacted at each price level within a candle, revealing where aggressive buyers and sellers are active.",
            },
      {
              question: "What does 'absorption' mean in order flow analysis?",
              options: ["Price moving quickly through a level", "Large orders being filled without significant price movement, indicating institutional activity", "A gap in price", "Volume declining"],
              correctIndex: 1,
              explanation: "Absorption occurs when large sell orders are absorbed by even larger buy orders (or vice versa) without price moving much. This signals institutional accumulation or distribution.",
            },
      {
              question: "Why is order flow analysis considered an edge over standard technical analysis?",
              options: ["It is easier to learn", "It works on all timeframes", "It shows the actual transactions driving price, not just the result", "It removes all risk"],
              correctIndex: 2,
              explanation: "Standard technical analysis shows you the result of order flow (price). Order flow analysis shows you the actual buying and selling activity causing price to move — giving you earlier, more informed signals.",
            }
    ],
  },
  {
    moduleId: 23,
    questions: [
      {
              question: "What is the typical relationship between Gold and the US Dollar?",
              options: ["They move in the same direction", "They have no relationship", "They are inversely correlated — when Dollar strengthens, Gold typically falls", "Gold always leads the Dollar"],
              correctIndex: 2,
              explanation: "Gold is priced in US Dollars. When the Dollar strengthens, it takes fewer Dollars to buy Gold, so Gold prices fall. This inverse relationship is one of the most consistent in financial markets.",
            },
      {
              question: "What does 'risk-on' sentiment mean for market behaviour?",
              options: ["Investors move to safe-haven assets", "Investors buy higher-risk assets like equities and sell safe-havens like Yen and Gold", "Volatility increases dramatically", "The Dollar always strengthens"],
              correctIndex: 1,
              explanation: "Risk-on means investors are confident and willing to take risk. They buy equities, high-yield currencies, and commodities while selling safe-havens like the Japanese Yen, Swiss Franc, and Gold.",
            },
      {
              question: "How should you use intermarket correlations in your trading?",
              options: ["As the primary entry signal", "To replace technical analysis", "As confirmation — check correlated markets support your directional bias before entering", "Only for long-term investing"],
              correctIndex: 2,
              explanation: "Correlations are most powerful as confirmation tools. Before entering a trade, verify that correlated markets are supporting your bias. A trade with intermarket confirmation has higher probability.",
            },
      {
              question: "What does it mean when a historically strong correlation breaks down?",
              options: ["Nothing significant", "The data is wrong", "It signals unusual market conditions — often fear, a liquidity crisis, or a major macro shift", "You should double your position"],
              correctIndex: 2,
              explanation: "Correlation breakdowns are powerful signals. When Gold rises despite a strong Dollar, or bonds and stocks fall together, it indicates extreme market stress requiring you to adjust your approach.",
            },
      {
              question: "Why is the Canadian Dollar sensitive to oil prices?",
              options: ["Canada imports large amounts of oil", "Canada is one of the world's largest oil exporters — oil revenue drives the economy", "The Bank of Canada pegs the CAD to oil", "Oil is priced in CAD"],
              correctIndex: 1,
              explanation: "Canada is a major oil exporter. Rising oil prices increase Canadian export revenue, strengthening the economy and the CAD. Falling oil prices have the opposite effect, making USD/CAD a useful oil proxy trade.",
            }
    ],
  },
  {
    moduleId: 24,
    questions: [
      {
              question: "If you hold three correlated long positions and your standard risk is 1% per trade, how should you size each?",
              options: ["1% each — they are separate trades", "2% each to compensate for correlation", "0.33% each so total correlated exposure stays at 1%", "0.5% each"],
              correctIndex: 2,
              explanation: "Correlated positions must be treated as a single exposure. If your max risk is 1% and you hold three correlated positions, each should be 0.33% so total exposure remains at 1%.",
            },
      {
              question: "At what drawdown level should you stop trading entirely for a full strategy review?",
              options: ["5% from peak", "10% from peak", "15% from peak", "20% from peak"],
              correctIndex: 2,
              explanation: "A 15% drawdown from your account peak is the trigger for a full stop and strategy review. This prevents catastrophic losses and forces an objective assessment of what has gone wrong.",
            },
      {
              question: "What is the benefit of scaling out of a trade?",
              options: ["It reduces your win rate", "It locks in partial profit while letting the remainder run, improving average exit", "It increases your risk", "It is only for short-term traders"],
              correctIndex: 1,
              explanation: "Scaling out takes partial profit at an early target (securing gains) while letting the rest run to a larger target. This improves your average exit price and reduces the psychological pressure of watching an open profit.",
            },
      {
              question: "What is the primary purpose of a tiered drawdown response system?",
              options: ["To increase position size during losing streaks", "To remove emotional decision-making during drawdown by pre-defining your response", "To track profits", "To find new strategies"],
              correctIndex: 1,
              explanation: "A tiered drawdown system pre-defines your response at each drawdown level (e.g., reduce size at -5%, stop at -15%). This removes the emotional temptation to 'trade your way back' during losing periods.",
            },
      {
              question: "Why is capital preservation considered more important than maximising returns?",
              options: ["It isn't — returns are always the priority", "Because you can't compound from zero — protecting your base is the foundation of long-term growth", "Because regulators require it", "Because it reduces taxes"],
              correctIndex: 1,
              explanation: "Compounding only works if you preserve your capital base. A trader who loses 50% needs a 100% gain to recover. Protecting capital during bad periods allows compounding to work in your favour over time.",
            }
    ],
  },
  {
    moduleId: 25,
    questions: [
      {
              question: "What is the 'straddle strategy' for news trading?",
              options: ["Going long before news", "Placing pending orders above and below price before a news release to catch the breakout in either direction", "Avoiding all news events", "Trading only after the news"],
              correctIndex: 1,
              explanation: "The straddle strategy places a buy stop above and a sell stop below the pre-news price range. Whichever order triggers first captures the initial breakout move, with the other order cancelled.",
            },
      {
              question: "Why is trading the initial news spike often dangerous?",
              options: ["The spread is always zero", "The initial spike is often a liquidity grab that reverses before the real move", "News events never cause large moves", "Brokers don't allow it"],
              correctIndex: 1,
              explanation: "The first 30-60 seconds after a major news release often sees a sharp spike that reverses — a liquidity grab before the real directional move. Trading the reaction (after the dust settles) is safer.",
            },
      {
              question: "Which economic release typically causes the largest forex market moves?",
              options: ["Housing starts", "Consumer confidence", "Non-Farm Payrolls (NFP)", "Retail sales"],
              correctIndex: 2,
              explanation: "Non-Farm Payrolls (NFP), released on the first Friday of each month, is the most impactful US economic release. It directly affects Fed policy expectations and can move USD pairs 100-200+ pips instantly.",
            },
      {
              question: "What should you do with open positions before a high-impact news event?",
              options: ["Always close them", "Always hold them", "Assess your risk — either close, reduce size, or widen stops depending on your exposure and conviction", "Add to them"],
              correctIndex: 2,
              explanation: "There is no single rule. Assess your open risk: if you have a large profit to protect, consider closing or reducing. If you have a small position with a tight stop, you might hold. The key is making a deliberate decision, not ignoring the event.",
            },
      {
              question: "What is the 'buy the rumour, sell the news' phenomenon?",
              options: ["Buying before news and selling after", "Price moves in anticipation of expected news, then reverses when the news confirms — because it was already priced in", "Trading only on rumours", "A strategy that always works"],
              correctIndex: 1,
              explanation: "Markets are forward-looking. If a rate hike is widely expected, the Dollar often rises in the days before the announcement. When the hike is confirmed, traders who bought in anticipation sell — causing a 'sell the news' reversal.",
            }
    ],
  },
  {
    moduleId: 26,
    questions: [
      {
              question: "What is the most common reason traders fail prop firm challenges?",
              options: ["Using the wrong strategy", "Hitting the daily drawdown limit by revenge trading after a loss", "Trading too few days", "Not using enough leverage"],
              correctIndex: 1,
              explanation: "The daily drawdown limit is the most common challenge killer. After a loss, traders attempt to recover the same day, hit the daily limit, and fail. The correct response to a loss is to stop trading for the day.",
            },
      {
              question: "What is the correct mindset for a prop firm challenge?",
              options: ["Maximise profits as fast as possible", "Trade your normal strategy with strict risk management — treat it like a real funded account", "Take more risk because it's not your money", "Only trade when you're certain"],
              correctIndex: 1,
              explanation: "The challenge mindset should be identical to how you'd trade a real funded account. Treat the challenge capital as real money. Your job is to demonstrate disciplined, consistent trading — not to hit the profit target as fast as possible.",
            },
      {
              question: "What does 'maximum overall drawdown' mean in a prop firm challenge?",
              options: ["The maximum you can lose in a single trade", "The maximum your account can fall from its starting balance before you fail the challenge", "The daily loss limit", "The maximum leverage allowed"],
              correctIndex: 1,
              explanation: "The maximum overall drawdown (typically 10% for FTMO) is the maximum your account can fall from its initial balance. If you start with $100k and lose $10k total, you fail — regardless of daily performance.",
            },
      {
              question: "How should you size positions during a prop firm challenge?",
              options: ["Maximum size to hit the profit target faster", "Conservative sizing (0.5-1% risk per trade) to protect against the drawdown limits", "The same as your personal account regardless of size", "Random sizing based on conviction"],
              correctIndex: 1,
              explanation: "Conservative position sizing (0.5-1% risk per trade) is essential during a challenge. The goal is to stay within drawdown limits while accumulating consistent gains. Oversizing is the fastest way to fail.",
            },
      {
              question: "What is a scaling plan in the context of prop firm trading?",
              options: ["A plan to increase leverage", "A programme where the firm increases your funded account size as you demonstrate consistent profitability", "A way to trade multiple challenges simultaneously", "A risk management tool"],
              correctIndex: 1,
              explanation: "Scaling plans reward consistent performance with larger funded accounts. FTMO and similar firms will increase your allocation (e.g., from $100k to $200k) if you consistently hit profit targets without breaching risk rules.",
            }
    ],
  },
  {
    moduleId: 27,
    questions: [
      {
              question: "What is the difference between a trading strategy and a trading system?",
              options: ["They are the same thing", "A strategy is a set of entry rules; a system includes entry, exit, risk management, review process, and psychological framework", "A system uses more indicators", "A strategy is for beginners"],
              correctIndex: 1,
              explanation: "A strategy tells you when to enter. A system governs everything: entry criteria, exit rules, position sizing, drawdown response, journaling, weekly review, and the psychological framework to execute consistently.",
            },
      {
              question: "What is the first step in building a trading system?",
              options: ["Choose your indicators", "Define your edge — the specific market condition where your strategy has a statistical advantage", "Open a live account", "Choose your broker"],
              correctIndex: 1,
              explanation: "Everything starts with defining your edge. What specific market condition gives you a statistical advantage? Without a clearly defined, testable edge, you don't have a system — you have a guess.",
            },
      {
              question: "How do you know if your trading system has a genuine edge?",
              options: ["It feels right", "It made money last week", "It shows positive expectancy over 100+ backtested trades with consistent results in forward testing", "A mentor told you it works"],
              correctIndex: 2,
              explanation: "A genuine edge is proven through 100+ backtested trades showing positive expectancy, then validated in forward testing on live unseen data. Feelings and recent results are not sufficient evidence.",
            },
      {
              question: "Why is a weekly review process essential for a trading system?",
              options: ["To find new strategies", "To identify patterns in your execution, refine your rules, and ensure you are improving over time", "To count your profits", "It isn't necessary if you have a good strategy"],
              correctIndex: 1,
              explanation: "Markets evolve and so do your psychological patterns. A weekly review identifies what's working, what isn't, and whether execution errors are creeping in. Without review, you can't improve systematically.",
            },
      {
              question: "What does 'process over outcome' mean for a trading system?",
              options: ["Focus only on profits", "Judge performance by whether you followed your system rules, not just by the trade result", "Ignore losing trades", "Change your system after every loss"],
              correctIndex: 1,
              explanation: "Individual trade outcomes contain randomness. A professional judges performance by execution quality — did you follow your rules? If yes, a losing trade is still a good trade. Consistent process execution leads to consistent results over time.",
            }
    ],
  },
  {
    moduleId: 28,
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
            }
    ],
  },
  {
    moduleId: 29,
    questions: [
      {
        question: "Why does trade management matter more than entry precision?",
        options: ["It does not — entries decide everything", "A good entry with poor management gives back the edge; an average entry with good management survives", "Management only matters for long-term positions", "Because brokers charge less on managed trades"],
        correctIndex: 1,
        explanation: "A solid entry with poor management gives back the edge you worked for. Survival is what allows a small edge to compound.",
      },
      {
        question: "Where should a stop loss be placed?",
        options: ["At a round number", "Where the loss becomes uncomfortable", "Where your trade idea is invalidated", "At a fixed 20 pips on every trade"],
        correctIndex: 2,
        explanation: "The stop marks where your idea is proven wrong — not where the pain starts. Size the trade to fit that stop.",
      },
      {
        question: "What is the main drawback of moving to breakeven too early?",
        options: ["It increases commission costs", "Normal retracement stops you out of trades that would have run", "It is not permitted by most brokers", "It widens the spread"],
        correctIndex: 1,
        explanation: "Breakeven removes risk but a portfolio of breakeven exits turns a profitable system into a flat month.",
      },
      {
        question: "In which condition do trailing stops work best?",
        options: ["Tight consolidation", "Strong, sustained momentum", "Low-volume sessions", "Immediately before news releases"],
        correctIndex: 1,
        explanation: "Trailing stops protect profit during clean directional moves. In chop, every minor pullback drags you out.",
      },
      {
        question: "What is the trade-off of taking partial profits?",
        options: ["It increases risk on the remaining position", "It reduces variance but also reduces your average win", "It removes the need for a stop loss", "It guarantees a higher win rate"],
        correctIndex: 1,
        explanation: "Partials are psychologically easier to sustain, but if your edge depends on a few large winners, scaling out erodes it.",
      }
    ],
  },
  {
    moduleId: 30,
    questions: [
      {
        question: "What do the five pillars of the C.L.E.A.R. Framework stand for?",
        options: ["Chart, Level, Entry, Analysis, Result", "Confluence, Level, Entry Trigger, Assessment of Risk, Reward", "Confirm, Learn, Execute, Adjust, Review", "Capital, Leverage, Exit, Alert, Risk"],
        correctIndex: 1,
        explanation: "Confluence, Level, Entry Trigger, Assessment of Risk, Reward. Work through them in order — failing any pillar means no trade.",
      },
      {
        question: "Which of these does NOT count as genuine confluence?",
        options: ["Higher timeframe trend plus a tested zone", "Four indicators that all measure momentum", "A level, a trigger candle and volume", "Structure alignment across two timeframes"],
        correctIndex: 1,
        explanation: "Confluence means independent reasons. Four momentum indicators are the same reason counted four times.",
      },
      {
        question: "Under the L pillar, what qualifies as a valid level?",
        options: ["Any price you find interesting", "A level visible on a higher timeframe where price has shown genuine interest", "The midpoint of the daily range", "Wherever your indicator crosses"],
        correctIndex: 1,
        explanation: "If you cannot point to the level on a higher timeframe chart, it is not a level. This filter alone removes most bad trades.",
      },
      {
        question: "Under the E pillar, is price arriving at your level a trigger?",
        options: ["Yes, that is the entry signal", "No — arrival is not a trigger; confirmation is", "Only in trending markets", "Only if volume is below average"],
        correctIndex: 1,
        explanation: "Price arriving at your level and then doing something is a trigger. The uncomfortable wait between arrival and confirmation is where most of the edge lives.",
      },
      {
        question: "What must exist before you click, under the A pillar?",
        options: ["A rough idea of where you would exit", "Stop loss, position size and percentage risk — all defined", "Confirmation from a second trader", "A screenshot of the setup"],
        correctIndex: 1,
        explanation: "All three exist before entry, never after. Without them you are not taking a trade, you are taking a position and hoping.",
      }
    ],
  },
  {
    moduleId: 31,
    questions: [
      {
        question: "Why does the module argue you should build a strategy rather than copy one?",
        options: ["Copied strategies are usually illegal", "A strategy you did not build is one you cannot troubleshoot", "Built strategies always have higher win rates", "Brokers penalise copied strategies"],
        correctIndex: 1,
        explanation: "When a copied setup starts losing you have no way to diagnose it, so you abandon it and start again elsewhere.",
      },
      {
        question: "What is the risk of a strategy that trades all five setup types?",
        options: ["It is too slow to execute", "It is not a strategy — it is a justification for taking whatever appears", "It requires more capital", "It cannot be used on CFDs"],
        correctIndex: 1,
        explanation: "The narrower your setup definition, the easier it is to backtest and the faster you learn whether it has an edge.",
      },
      {
        question: "How should an entry trigger be written?",
        options: ["As a general principle to interpret in the moment", "As a sentence another person could follow without asking a question", "As a list of indicator names", "As a target price only"],
        correctIndex: 1,
        explanation: "A rule needing interpretation gets interpreted generously on days you want to trade and strictly on days you do not.",
      },
      {
        question: "Which strategy component most determines whether you survive a losing streak?",
        options: ["The entry trigger", "The risk model", "The setup type", "The session filter"],
        correctIndex: 1,
        explanation: "The risk model determines survival. Every other component determines how well you do once you have survived.",
      },
      {
        question: "When should you change your written strategy?",
        options: ["After any losing trade", "On evidence from your journal, reviewed monthly", "Whenever a new setup looks appealing", "Weekly, to stay adaptive"],
        correctIndex: 1,
        explanation: "Review monthly and change only with evidence. Rewriting after a single bad trade is how traders end up with no strategy at all.",
      }
    ],
  },
];

// Preserved question sets awaiting their module or masterclass.
export const quizBank: BankedQuiz[] = [
  {
    topic: "Japanese Candlesticks",
    destination: "Indicator Masterclass",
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
    topic: "Moving Averages & RSI",
    destination: "Indicator Masterclass",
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
    topic: "Fibonacci Retracements",
    destination: "Indicator Masterclass",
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
    topic: "Multi-Timeframe Analysis",
    destination: "Core Module 22 — Multi-Timeframe Mastery",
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
    topic: "Harmonic Patterns",
    destination: "Core Module 16 — supplementary",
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
    topic: "Strategy, Backtesting & Edge",
    destination: "Core Module 5 content now shipped — retained as supplementary",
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
    topic: "Prop Firm Fundamentals",
    destination: "Core Module 8 / Prop Firm Mastery — supplementary",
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
    topic: "Gartley & Harmonic Geometry",
    destination: "Core Module 16 — supplementary",
    questions: [
      {
              question: "What is the defining feature of a Gartley pattern?",
              options: ["It always forms at market tops", "It uses specific Fibonacci ratios to define each leg", "It requires a gap in price", "It only works on daily charts"],
              correctIndex: 1,
              explanation: "Harmonic patterns like the Gartley are defined by precise Fibonacci ratios at each turning point (X, A, B, C, D), which is what distinguishes them from regular chart patterns.",
            },
      {
              question: "What is the D-point in a harmonic pattern?",
              options: ["The starting point of the pattern", "The highest point of the pattern", "The potential reversal zone where you enter the trade", "The stop loss level"],
              correctIndex: 2,
              explanation: "The D-point is the completion of the harmonic pattern and represents the Potential Reversal Zone (PRZ) — the area where you look for entry signals.",
            },
      {
              question: "Which Fibonacci level defines the B-point retracement in a classic Gartley?",
              options: ["0.382", "0.618", "0.786", "1.272"],
              correctIndex: 1,
              explanation: "In a Gartley pattern, the B-point retraces to the 0.618 Fibonacci level of the XA leg. This is one of the key ratios that defines the pattern.",
            },
      {
              question: "Why are harmonic patterns considered high-probability setups?",
              options: ["They never fail", "They combine geometric price structure with multiple Fibonacci confluences", "They are easy to spot", "They work best in trending markets only"],
              correctIndex: 1,
              explanation: "Harmonic patterns combine geometric symmetry with multiple Fibonacci confluences at the reversal zone, creating a high-probability setup with clearly defined risk.",
            },
      {
              question: "Where should you place your stop loss on a harmonic trade?",
              options: ["At the A-point", "At the X-point (beyond the pattern's origin)", "At the B-point", "50 pips above/below entry"],
              correctIndex: 1,
              explanation: "The stop loss is placed beyond the X-point. If price moves past X, the pattern is invalidated. This gives the trade room to breathe while defining maximum risk.",
            },
    ],
  },
];

export function getQuizByModuleId(moduleId: number): ModuleQuiz | undefined {
  return quizzes.find((q) => q.moduleId === moduleId);
}
