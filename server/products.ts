// STRIPE PRODUCTS — RiskRight FX CFD Trading Course
// Centralised product/price definitions for Stripe checkout
// ============================================================

export const CFD_COURSE = {
  name: "RiskRight FX — CFD Trading Mastery Course",
  description:
    "27-module, 150-page complete CFD trading system by @riskrightfx. " +
    "Covers CFD fundamentals, Smart Money Concepts, Risk Management, " +
    "Trading Psychology, Order Flow, Intermarket Analysis, Prop Firm Mastery, " +
    "and Building a Complete Trading System. Includes video lessons, quizzes, " +
    "downloadable resources, and a completion certificate.",
  // Stripe price in cents (USD) — Launch price $497 (full price $997)
  amountCents: 49700, // $497.00
  currency: "usd",
} as const;
