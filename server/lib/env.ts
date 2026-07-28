export const ENV = {
  // Railway injects DATABASE_URL and PORT automatically.
  databaseUrl: process.env.DATABASE_URL ?? "",
  isProduction: process.env.NODE_ENV === "production",

  // Clerk — set both in Railway service variables.
  clerkPublishableKey: process.env.CLERK_PUBLISHABLE_KEY ?? "",
  clerkSecretKey: process.env.CLERK_SECRET_KEY ?? "",

  // Stripe
  stripeSecretKey: process.env.STRIPE_SECRET_KEY ?? "",
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET ?? "",

  // Clerk user id of the course owner, used to show the owner-only Stripe banner.
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
};
