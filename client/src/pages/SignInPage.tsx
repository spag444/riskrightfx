// ============================================================
// SIGN IN — Clerk hosted component on the course's dark palette
// ============================================================

import { SignIn } from "@clerk/clerk-react";

export default function SignInPage() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-16"
      style={{ backgroundColor: "#1A1A2E" }}
    >
      <h1
        className="mb-8 text-2xl tracking-wide"
        style={{ color: "#C9A84C", fontFamily: "'Playfair Display', serif" }}
      >
        RiskRight FX
      </h1>
      <SignIn
        routing="virtual"
        signUpUrl="/sign-up"
        forceRedirectUrl="/course"
      />
    </div>
  );
}
