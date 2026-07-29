// ============================================================
// COURSE DASHBOARD — RiskRight FX CFD Trading Course
// Premium redesign: stats bar, level grouping, polished cards
// ============================================================

import { useLocation, useSearch } from "wouter";
import { useEffect, useState } from "react";
import { useProgress } from "@/contexts/ProgressContext";
import { modules, getModuleNumber } from "@/lib/courseData";
import {
  TrendingUp, CheckCircle, Circle, ChevronRight, LogOut,
  BookOpen, PlayCircle, Unlock, Lock, Trophy, Flame, Target
} from "lucide-react";
import { toast } from "sonner";
import CertificateBanner from "@/components/CertificateBanner";

const TAG_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Beginner:     { bg: "rgba(16,185,129,0.08)",  text: "#059669", border: "rgba(16,185,129,0.2)"  },
  Intermediate: { bg: "rgba(245,158,11,0.08)",  text: "#B45309", border: "rgba(245,158,11,0.2)"  },
  Advanced:     { bg: "rgba(239,68,68,0.08)",   text: "#B91C1C", border: "rgba(239,68,68,0.2)"   },
};

const LEVEL_ORDER = ["Beginner", "Intermediate", "Advanced"];

export default function CourseDashboard() {
  const [, navigate] = useLocation();
  const search = useSearch();
  const { isComplete, progressPercent, completedModules, hasAccess, accessLoading, grantAccess, revokeAccess, canAccessModule } = useProgress();
  const [activeFilter, setActiveFilter] = useState<string>("All");

  useEffect(() => {
    const params = new URLSearchParams(search);
    if (params.get("payment") === "success") {
      grantAccess();
      toast.success("Payment successful! Welcome to the course.");
      window.history.replaceState({}, "", "/course");
    }
  }, [search]);

  if (accessLoading && !hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#FAFAF7" }}>
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-3"
            style={{ borderColor: "#C9A84C", borderTopColor: "transparent" }} />
          <p className="text-sm" style={{ color: "#888" }}>Verifying access…</p>
        </div>
      </div>
    );
  }

  const completedCount = completedModules.size;
  const nextModule = modules.find((m) => !isComplete(m.id));
  const beginnerModules = modules.filter(m => m.tag === "Beginner");
  const intermediateModules = modules.filter(m => m.tag === "Intermediate");
  const advancedModules = modules.filter(m => m.tag === "Advanced");

  const completedBeginner = beginnerModules.filter(m => isComplete(m.id)).length;
  const completedIntermediate = intermediateModules.filter(m => isComplete(m.id)).length;
  const completedAdvanced = advancedModules.filter(m => isComplete(m.id)).length;

  const filteredModules = activeFilter === "All" ? modules : modules.filter(m => m.tag === activeFilter);

  const stats = [
    { label: "Completed", value: `${completedCount}/${modules.length}`, icon: <CheckCircle className="w-5 h-5" style={{ color: "#C9A84C" }} /> },
    { label: "Progress", value: `${progressPercent}%`, icon: <Target className="w-5 h-5" style={{ color: "#C9A84C" }} /> },
    { label: "Streak", value: completedCount > 0 ? `${Math.min(completedCount, 7)} days` : "0 days", icon: <Flame className="w-5 h-5" style={{ color: "#C9A84C" }} /> },
    { label: "Certificate", value: completedCount === modules.length ? "Earned!" : "In Progress", icon: <Trophy className="w-5 h-5" style={{ color: "#C9A84C" }} /> },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#F5F4F0", fontFamily: "'Source Sans 3', sans-serif" }}>

      {/* ── Top Navigation ── */}
      <nav className="sticky top-0 z-40 border-b"
        style={{ background: "rgba(250,250,247,0.97)", backdropFilter: "blur(10px)", borderColor: "#E8E5DE" }}>
        <div className="container flex items-center justify-between py-4">
          <button onClick={() => navigate("/")} className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" style={{ color: "#C9A84C" }} />
            <span className="font-bold tracking-wide text-sm uppercase" style={{ color: "#1A1A2E" }}>RiskRight FX</span>
          </button>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-32 h-1.5 rounded-full overflow-hidden" style={{ background: "#E8E5DE" }}>
                <div className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${progressPercent}%`, background: "linear-gradient(90deg, #C9A84C, #E8C96A)" }} />
              </div>
              <span className="text-xs font-bold" style={{ color: "#C9A84C" }}>{progressPercent}%</span>
            </div>
            <button onClick={() => { revokeAccess(); navigate("/"); }}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all hover:bg-red-50"
              style={{ color: "#888", borderColor: "#DDD" }}>
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="container py-10">

        {/* ── Welcome Header ── */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#C9A84C" }}>Your Learning Dashboard</p>
          <h1 className="text-3xl md:text-4xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
            CFD Trading Mastery Course
          </h1>
          <p className="text-sm" style={{ color: "#888" }}>by @riskrightfx · {modules.length} modules · Beginner to Advanced</p>
        </div>

        {/* ── Stats Bar ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl p-4 bg-white flex items-center gap-3"
              style={{ border: "1px solid #E8E5DE" }}>
              {stat.icon}
              <div>
                <p className="text-lg font-bold leading-tight" style={{ color: "#1A1A2E" }}>{stat.value}</p>
                <p className="text-xs" style={{ color: "#AAA" }}>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Certificate Banner ── */}
        {completedCount === modules.length && <CertificateBanner />}

        {/* ── Continue Banner ── */}
        {nextModule && (
          <div className="mb-8 p-5 rounded-xl flex items-center justify-between gap-4 cursor-pointer transition-all hover:shadow-md"
            style={{ background: "#1A1A2E", border: "1px solid rgba(201,168,76,0.25)" }}
            onClick={() => navigate(`/course/${nextModule.slug}`)}>
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(201,168,76,0.15)" }}>
                <BookOpen className="w-5 h-5" style={{ color: "#C9A84C" }} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest mb-0.5" style={{ color: "rgba(201,168,76,0.7)" }}>
                  {completedCount === 0 ? "Start Here" : "Continue Learning"}
                </p>
                <p className="font-semibold text-white">
                  Module {String(getModuleNumber(nextModule.id)).padStart(2, "0")}: {nextModule.title}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>{nextModule.subtitle}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 flex-shrink-0" style={{ color: "#C9A84C" }} />
          </div>
        )}

        {/* ── Level Progress Summary ── */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { label: "Beginner", count: beginnerModules.length, done: completedBeginner, color: "#059669" },
            { label: "Intermediate", count: intermediateModules.length, done: completedIntermediate, color: "#B45309" },
            { label: "Advanced", count: advancedModules.length, done: completedAdvanced, color: "#B91C1C" },
          ].map((level) => (
            <button key={level.label}
              onClick={() => setActiveFilter(activeFilter === level.label ? "All" : level.label)}
              className="rounded-xl p-4 bg-white text-left transition-all hover:shadow-sm"
              style={{
                border: activeFilter === level.label ? `1.5px solid ${level.color}` : "1px solid #E8E5DE",
              }}>
              <p className="text-xs font-bold mb-2" style={{ color: level.color }}>{level.label}</p>
              <p className="text-xl font-bold" style={{ color: "#1A1A2E" }}>{level.done}/{level.count}</p>
              <div className="mt-2 h-1 rounded-full overflow-hidden" style={{ background: "#F0EDE8" }}>
                <div className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${level.count > 0 ? (level.done / level.count) * 100 : 0}%`, background: level.color }} />
              </div>
            </button>
          ))}
        </div>

        {/* ── Filter Tabs ── */}
        <div className="flex items-center gap-2 mb-6">
          {["All", "Beginner", "Intermediate", "Advanced"].map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)}
              className="text-xs px-4 py-1.5 rounded-full font-semibold transition-all"
              style={activeFilter === f
                ? { background: "#1A1A2E", color: "#C9A84C" }
                : { background: "white", color: "#888", border: "1px solid #E8E5DE" }}>
              {f}
            </button>
          ))}
          <span className="ml-auto text-xs" style={{ color: "#AAA" }}>{filteredModules.length} modules</span>
        </div>

        {/* ── Module Grid ── */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredModules.map((mod) => {
            const done = isComplete(mod.id);
            const isFreePreview = mod.id === 1 && !hasAccess;
            const accessible = canAccessModule(mod.id);
            const tagStyle = TAG_COLORS[mod.tag];

            return (
              <div key={mod.id}
                onClick={() => accessible && navigate(`/course/${mod.slug}`)}
                className={`rounded-xl bg-white transition-all duration-200 ${accessible ? "cursor-pointer hover:shadow-md hover:-translate-y-0.5" : "cursor-not-allowed opacity-50"}`}
                style={{
                  border: done ? "1.5px solid rgba(201,168,76,0.5)" : "1px solid #E8E5DE",
                  transform: accessible ? undefined : "none",
                }}>
                {/* Card top accent */}
                {done && (
                  <div className="h-0.5 rounded-t-xl" style={{ background: "linear-gradient(90deg, #C9A84C, #E8C96A)" }} />
                )}

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={done
                          ? { background: "rgba(201,168,76,0.12)" }
                          : accessible
                            ? { background: "#F5F4F0" }
                            : { background: "#F5F4F0" }}>
                        {done
                          ? <CheckCircle className="w-4 h-4" style={{ color: "#C9A84C" }} />
                          : !accessible
                            ? <Lock className="w-4 h-4" style={{ color: "#CCC" }} />
                            : <span className="text-sm font-black" style={{ fontFamily: "'Playfair Display', serif", color: "#CCC" }}>
                                {String(getModuleNumber(mod.id)).padStart(2, "0")}
                              </span>}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-sm leading-tight" style={{ color: "#1A1A2E" }}>
                          {mod.title}
                        </h3>
                        <p className="text-xs mt-0.5" style={{ color: "#AAA" }}>{mod.pages.length} pages</p>
                      </div>
                    </div>
                    {!done && accessible && (
                      <ChevronRight className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#DDD" }} />
                    )}
                  </div>

                  <p className="text-xs leading-relaxed mb-4" style={{ color: "#888" }}>{mod.subtitle}</p>

                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs px-2.5 py-0.5 rounded-full font-medium"
                      style={{ background: tagStyle.bg, color: tagStyle.text, border: `1px solid ${tagStyle.border}` }}>
                      {mod.tag}
                    </span>
                    {mod.videoUrl && (
                      <span className="flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full font-medium"
                        style={{ background: "rgba(201,168,76,0.08)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.2)" }}>
                        <PlayCircle className="w-3 h-3" />
                        Video
                      </span>
                    )}
                    {isFreePreview && (
                      <span className="flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full font-medium"
                        style={{ background: "rgba(16,185,129,0.08)", color: "#059669", border: "1px solid rgba(16,185,129,0.2)" }}>
                        <Unlock className="w-3 h-3" />
                        Free Preview
                      </span>
                    )}
                    {done && (
                      <span className="ml-auto text-xs font-semibold" style={{ color: "#C9A84C" }}>✓ Done</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Bottom CTA for non-paid users ── */}
        {!hasAccess && (
          <div className="mt-12 p-8 rounded-2xl text-center"
            style={{ background: "#1A1A2E", border: "1px solid rgba(201,168,76,0.2)" }}>
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#C9A84C" }}>Unlock Full Access</p>
            <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Get All 27 Modules
            </h3>
            <p className="text-sm mb-6" style={{ color: "rgba(255,255,255,0.5)" }}>
              One payment. Lifetime access. Everything from beginner foundations to prop firm mastery.
            </p>
            <button onClick={() => navigate("/")}
              className="px-8 py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #C9A84C, #E8C96A)", color: "#1A1A2E" }}>
              Enrol Now — $997
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
