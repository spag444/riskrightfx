// STRIPE PRODUCTS — RiskRight FX CFD Trading Course
// Centralised product/price definitions for Stripe checkout
// ============================================================

export const CFD_COURSE = {
  name: "CFD Trading Course — Complete Curriculum",
  description:
    "19-module, 120-page complete CFD trading curriculum by @riskrightfx. " +
    "Covers everything from CFD fundamentals to Smart Money Concepts, " +
    "Risk Management, Trading Psychology, and Prop Firm strategies.",
  // Stripe price in cents (USD)
  amountCents: 29700, // $297.00
  currency: "usd",
} as const;
