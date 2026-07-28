// ============================================================
// OWNER STRIPE BANNER — only visible to the course owner
// Reminds them to claim their Stripe sandbox before it expires
// ============================================================

import { useState } from "react";
import { AlertTriangle, X, ExternalLink } from "lucide-react";
import { trpc } from "@/lib/trpc";

const STRIPE_CLAIM_URL =
  "https://dashboard.stripe.com/claim_sandbox/YWNjdF8xVEZqN3JHWEJsMUY2bTNiLDE3NzUyNTkyNDEv100eW3bJ9SC";

const EXPIRY_DATE = "26 May 2026";

export default function OwnerStripeBanner() {
  const { data: user } = trpc.auth.me.useQuery();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem("rrf_stripe_banner_dismissed") === "true";
    } catch {
      return false;
    }
  });

  // Only show to the authenticated owner — check by VITE_APP_ID owner hint
  // The owner is identified by their openId matching OWNER_OPEN_ID env var
  // We use a simple heuristic: show to the first user (id === 1) or admin role
  const isOwner = user?.role === "admin";

  if (!isOwner || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem("rrf_stripe_banner_dismissed", "true");
    } catch {}
  };

  return (
    <div
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-4 sm:max-w-sm z-50 rounded-xl p-4 shadow-2xl"
      style={{
        background: "#1A1A2E",
        border: "1px solid rgba(201,168,76,0.5)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" style={{ color: "#C9A84C" }} />
          <span
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: "#C9A84C" }}
          >
            Action Required
          </span>
        </div>
        <button
          onClick={handleDismiss}
          className="text-gray-500 hover:text-gray-300 transition-colors flex-shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <p className="text-sm text-white font-semibold mb-1">Claim Your Stripe Sandbox</p>
      <p className="text-xs mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>
        Your Stripe test environment expires on <strong style={{ color: "rgba(255,255,255,0.8)" }}>{EXPIRY_DATE}</strong>.
        Claim it now to activate test payments and prepare for going live.
      </p>

      {/* CTA */}
      <a
        href={STRIPE_CLAIM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-90"
        style={{ background: "#C9A84C", color: "#0D1117" }}
      >
        <ExternalLink className="w-3.5 h-3.5" />
        Claim Stripe Sandbox
      </a>

      <button
        onClick={handleDismiss}
        className="mt-2 w-full text-xs py-1.5 text-center transition-colors"
        style={{ color: "rgba(255,255,255,0.3)" }}
      >
        Dismiss
      </button>
    </div>
  );
}
