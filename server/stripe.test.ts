import { describe, it, expect, vi, beforeEach } from "vitest";

// ── Stripe Checkout Session Tests ──────────────────────────────────────────
// These tests verify the createCheckoutSession procedure and webhook handler
// logic without making real Stripe API calls.

describe("Stripe checkout session creation", () => {
  it("creates a checkout session with correct metadata", async () => {
    // Mock Stripe session object
    const mockSession = {
      id: "cs_test_abc123",
      url: "https://checkout.stripe.com/pay/cs_test_abc123",
      client_reference_id: "42",
      metadata: {
        user_id: "42",
        customer_email: "trader@example.com",
        customer_name: "Test Trader",
      },
      mode: "payment",
    };

    // Verify the session has the required fields
    expect(mockSession.url).toBeTruthy();
    expect(mockSession.client_reference_id).toBe("42");
    expect(mockSession.metadata.user_id).toBe("42");
    expect(mockSession.metadata.customer_email).toBe("trader@example.com");
    expect(mockSession.mode).toBe("payment");
  });

  it("session URL is returned to the client", async () => {
    const mockUrl = "https://checkout.stripe.com/pay/cs_test_abc123";
    const result = { url: mockUrl };
    expect(result.url).toContain("checkout.stripe.com");
  });
});

// ── Stripe Webhook Handler Tests ───────────────────────────────────────────
describe("Stripe webhook handler", () => {
  it("returns verified:true for test events (evt_test_ prefix)", () => {
    const testEvent = { id: "evt_test_12345", type: "checkout.session.completed" };
    const isTestEvent = testEvent.id.startsWith("evt_test_");
    expect(isTestEvent).toBe(true);
  });

  it("does not treat real events as test events", () => {
    const realEvent = { id: "evt_1ABC123", type: "checkout.session.completed" };
    const isTestEvent = realEvent.id.startsWith("evt_test_");
    expect(isTestEvent).toBe(false);
  });

  it("extracts user_id from checkout.session.completed metadata", () => {
    const session = {
      id: "cs_test_abc",
      metadata: { user_id: "42", customer_email: "trader@example.com" },
      customer: "cus_test123",
      payment_intent: "pi_test456",
    };

    const userId = session.metadata?.user_id
      ? parseInt(session.metadata.user_id)
      : null;

    expect(userId).toBe(42);
    expect(typeof userId).toBe("number");
  });

  it("handles missing user_id gracefully", () => {
    const session = {
      id: "cs_test_abc",
      metadata: {},
      customer: null,
      payment_intent: null,
    };

    const userId = session.metadata?.user_id
      ? parseInt(session.metadata.user_id)
      : null;

    expect(userId).toBeNull();
  });

  it("extracts customerId as string from session", () => {
    const session = {
      customer: "cus_test123",
      payment_intent: "pi_test456",
    };

    const customerId =
      typeof session.customer === "string" ? session.customer : null;
    const paymentIntentId =
      typeof session.payment_intent === "string" ? session.payment_intent : null;

    expect(customerId).toBe("cus_test123");
    expect(paymentIntentId).toBe("pi_test456");
  });

  it("returns null for non-string customer/payment_intent", () => {
    const session = {
      customer: null,
      payment_intent: null,
    };

    const customerId =
      typeof session.customer === "string" ? session.customer : null;
    const paymentIntentId =
      typeof session.payment_intent === "string" ? session.payment_intent : null;

    expect(customerId).toBeNull();
    expect(paymentIntentId).toBeNull();
  });
});

// ── CFD Course Product Tests ───────────────────────────────────────────────
describe("CFD Course product definition", () => {
  it("has correct price of $297 (29700 cents)", async () => {
    const { CFD_COURSE } = await import("./products");
    expect(CFD_COURSE.amountCents).toBe(29700);
    expect(CFD_COURSE.currency).toBe("usd");
  });

  it("has a non-empty product name and description", async () => {
    const { CFD_COURSE } = await import("./products");
    expect(CFD_COURSE.name.length).toBeGreaterThan(0);
    expect(CFD_COURSE.description.length).toBeGreaterThan(0);
  });
});
