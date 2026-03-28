// ============================================================
// COURSE DASHBOARD — RiskRight FX CFD Trading Course
// Design: "Obsidian Gold" — warm off-white, gold accents
// Shows: progress bar, module grid, completion status
// ============================================================

import { useLocation, useSearch } from "wouter";
import { useEffect } from "react";
import { useProgress } from "@/contexts/ProgressContext";
import { modules } from "@/lib/courseData";
import { TrendingUp, CheckCircle, Circle, ChevronRight, LogOut, BookOpen, PlayCircle, Unlock } from "lucide-react";
import { toast } from "sonner";
import CertificateBanner from "@/components/CertificateBanner";

const TAG_COLORS: Record<string, string> = {
  Beginner: "bg-emerald-100 text-emerald-800",
  Intermediate: "bg-amber-100 text-amber-800",
  Advanced: "bg-rose-100 text-rose-800",
};

export default function CourseDashboard() {
  const [, navigate] = useLocation();
  const search = useSearch();
  const { isComplete, progressPercent, completedModules, hasAccess, accessLoading, grantAccess, revokeAccess, canAccessModule } = useProgress();

  // Handle successful payment redirect from Stripe
  useEffect(() => {
    const params = new URLSearchParams(search);
    if (params.get("payment") === "success") {
      grantAccess();
      toast.success("Payment successful! Welcome to the course.");
      // Clean up the query param
      window.history.replaceState({}, "", "/course");
    }
  }, [search]);

  // Show loading while verifying access from server
  if (accessLoading && !hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#FAFAF7" }}>
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-3" style={{ borderColor: "#C9A84C", borderTopColor: "transparent" }} />
          <p className="text-sm" style={{ color: "#888" }}>Verifying access…</p>
        </div>
      </div>
    );
  }

  // Allow visitors to reach the dashboard to see the free preview module
  // Full access check is done at module-card level via canAccessModule()

  const completedCount = completedModules.size;
  const nextModule = modules.find((m) => !isComplete(m.id));

  return (
    <div className="min-h-screen" style={{ background: "#FAFAF7", fontFamily: "'Source Sans 3', sans-serif" }}>
      {/* ── Top Navigation ── */}
      <nav className="sticky top-0 z-40 border-b"
        style={{ background: "rgba(250,250,247,0.95)", backdropFilter: "blur(8px)", borderColor: "#E8E5DE" }}>
        <div className="container flex items-center justify-between py-4">
          <button onClick={() => navigate("/")} className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" style={{ color: "#C9A84C" }} />
            <span className="font-bold tracking-wide text-sm uppercase" style={{ color: "#1A1A2E" }}>RiskRight FX</span>
          </button>
          <div className="flex items-center gap-4">
            <span className="text-sm hidden sm:block" style={{ color: "#888" }}>
              {completedCount} / {modules.length} modules complete
            </span>
            <button onClick={() => { revokeAccess(); navigate("/"); }}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded border"
              style={{ color: "#888", borderColor: "#DDD" }}>
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exit Course</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="container py-10">
        {/* ── Welcome Header ── */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
            CFD Trading Course
          </h1>
          <p className="text-sm mb-6" style={{ color: "#888" }}>by @riskrightfx · {modules.length} Modules · Beginner to Advanced</p>

          {/* Progress bar */}
          <div className="max-w-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold" style={{ color: "#1A1A2E" }}>Your Progress</span>
              <span className="text-sm font-bold" style={{ color: "#C9A84C" }}>{progressPercent}%</span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "#E8E5DE" }}>
              <div className="h-full rounded-full transition-all duration-700"
                style={{ width: `${progressPercent}%`, background: "linear-gradient(90deg, #C9A84C, #E8C96A)" }} />
            </div>
            <p className="text-xs mt-2" style={{ color: "#AAA" }}>
              {completedCount === 0
                ? "Start with Module 01 below"
                : completedCount === modules.length
                ? "All modules complete — download your certificate below!"
                : `${modules.length - completedCount} modules remaining`}
            </p>
          </div>
        </div>

        {/* ── Certificate Banner (shown when all modules complete) ── */}
        {completedCount === modules.length && <CertificateBanner />}

        {/* ── Continue Banner ── */}
        {nextModule && (
          <div className="mb-10 p-5 rounded-lg flex items-center justify-between gap-4 cursor-pointer"
            style={{ background: "#1A1A2E", border: "1px solid rgba(201,168,76,0.3)" }}
            onClick={() => navigate(`/course/${nextModule.slug}`)}>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(201,168,76,0.15)" }}>
                <BookOpen className="w-5 h-5" style={{ color: "#C9A84C" }} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest mb-0.5" style={{ color: "rgba(201,168,76,0.7)" }}>
                  {completedCount === 0 ? "Start Here" : "Continue Learning"}
                </p>
                <p className="font-semibold text-white text-sm">
                  Module {String(nextModule.id).padStart(2, "0")}: {nextModule.title}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 flex-shrink-0" style={{ color: "#C9A84C" }} />
          </div>
        )}

        {/* ── Module Grid ── */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {modules.map((mod) => {
            const done = isComplete(mod.id);
            const isFreePreview = mod.id === 1 && !hasAccess;
            const accessible = canAccessModule(mod.id);
            return (
              <div key={mod.id}
                className={`module-card rounded-lg bg-white p-5 ${accessible ? "cursor-pointer" : "cursor-not-allowed opacity-60"}`}
                style={{ borderColor: done ? "#C9A84C" : isFreePreview ? "rgba(201,168,76,0.5)" : "#E8E5DE", borderLeftWidth: done || isFreePreview ? "3px" : "1px" }}
                onClick={() => accessible && navigate(`/course/${mod.slug}`)}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xl font-black leading-none"
                      style={{ fontFamily: "'Playfair Display', serif", color: done ? "#C9A84C" : "#DDD" }}>
                      {String(mod.id).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-semibold text-sm leading-tight" style={{ color: "#1A1A2E" }}>
                        {mod.title}
                      </h3>
                      <p className="text-xs mt-0.5" style={{ color: "#AAA" }}>{mod.pages.length} pages</p>
                    </div>
                  </div>
                  {done
                    ? <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: "#C9A84C" }} />
                    : <Circle className="w-5 h-5 flex-shrink-0" style={{ color: "#DDD" }} />}
                </div>
                <p className="text-xs leading-relaxed mb-3" style={{ color: "#888" }}>{mod.subtitle}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[mod.tag]}`}>
                      {mod.tag}
                    </span>
                    {mod.videoUrl && (
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ background: "rgba(201,168,76,0.12)", color: "#C9A84C" }}>
                        <PlayCircle className="w-3 h-3" />
                        Video
                      </span>
                    )}
                    {isFreePreview && (
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{ background: "rgba(34,197,94,0.12)", color: "#16a34a" }}>
                        <Unlock className="w-3 h-3" />
                        Free Preview
                      </span>
                    )}
                  </div>
                  <ChevronRight className="w-4 h-4" style={{ color: accessible ? "#CCC" : "#DDD" }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
