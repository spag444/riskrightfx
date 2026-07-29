// ============================================================
// SIGN UP — Clerk hosted component on the course dark palette
// ============================================================

import { SignUp } from "@clerk/clerk-react";

export default function SignUpPage() {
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
      <SignUp
        routing="virtual"
        signInUrl="/sign-in"
        forceRedirectUrl="/course"
      />
    </div>
  );
}
