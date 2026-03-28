// ============================================================
// LANDING PAGE — RiskRight FX CFD Trading Course
// Design: "Obsidian Gold" — dark hero, warm off-white content
// Sections: Nav | Hero | Stats | What You'll Learn | Modules | CTA | Footer
// ============================================================

import { useLocation } from "wouter";
import { useProgress } from "@/contexts/ProgressContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { modules, courseStats } from "@/lib/courseData";
import { CheckCircle, BookOpen, TrendingUp, Shield, ChevronRight, Star, Lock, Loader2, LogIn } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { getLoginUrl } from "@/const";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/hero_main-Hcq3xbNpXshZu4QJBD2iFd.webp";
const MODULES_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/hero_modules-czxsJ5e7raxyrPBiEkyqA3.webp";
const TESTIMONIAL_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663464353460/hfu5eaqfL7vKbCMjXVGZk2/testimonial_bg-QKGauKreP6DU2GjMew46Zh.webp";

const TAG_COLORS: Record<string, string> = {
  Beginner: "bg-emerald-100 text-emerald-800",
  Intermediate: "bg-amber-100 text-amber-800",
  Advanced: "bg-rose-100 text-rose-800",
};

export default function Landing() {
  const [, navigate] = useLocation();
  const { hasAccess } = useProgress();
  const { isAuthenticated, loading: authLoading } = useAuth();

  const checkoutMutation = trpc.course.createCheckoutSession.useMutation({
    onSuccess: (data) => {
      if (data.url) {
        // Use same-tab redirect — window.open() is blocked by mobile browsers
        // when called from an async callback (not a direct user gesture)
        window.location.href = data.url;
      }
    },
    onError: () => {
      toast.error("Could not start checkout. Please try again.");
    },
  });

  const handleEnroll = () => {
    if (!isAuthenticated) {
      // Redirect to login, then return to this page
      const loginUrl = getLoginUrl();
      window.location.href = loginUrl;
      return;
    }
    checkoutMutation.mutate({ origin: window.location.origin });
  };

  const handleViewCourse = () => navigate("/course");

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{ background: "rgba(26,26,46,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" style={{ color: "#C9A84C" }} />
          <span className="font-bold text-white tracking-wide text-sm uppercase">RiskRight FX</span>
        </div>
        <div className="flex items-center gap-4">
          {hasAccess ? (
            <button onClick={handleViewCourse}
              className="btn-gold px-5 py-2 rounded text-xs font-bold uppercase tracking-widest">
              My Course
            </button>
          ) : (
            <button onClick={handleEnroll} disabled={checkoutMutation.isPending}
              className="btn-gold px-5 py-2 rounded text-xs font-bold uppercase tracking-widest flex items-center gap-2 disabled:opacity-70">
              {checkoutMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
              Enroll Now
            </button>
          )}
        </div>
      </nav>

      {/* ── Hero Section ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: "#0D1117" }}>
        <div className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${HERO_IMG})` }} />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(13,17,23,0.3) 0%, rgba(13,17,23,0.7) 60%, rgba(13,17,23,1) 100%)" }} />

        <div className="relative z-10 container text-center pt-24 pb-16">
          <div className="animate-fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ background: "rgba(201,168,76,0.15)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)" }}>
              Complete CFD Trading Curriculum
            </span>
          </div>
          <h1 className="animate-fade-up-delay-1 text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif", color: "#FFFFFF" }}>
            Master CFD Trading<br />
            <span className="gold-shimmer-text">From Zero to Pro</span>
          </h1>
          <p className="animate-fade-up-delay-2 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.7)" }}>
            A complete, structured 19-module curriculum covering everything from CFD fundamentals 
            to Smart Money Concepts, Risk Management, and Trading Psychology.
          </p>
          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            {hasAccess ? (
              <button onClick={handleViewCourse}
                className="btn-gold px-10 py-4 rounded text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                Continue Learning <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button onClick={handleEnroll} disabled={checkoutMutation.isPending || authLoading}
                  className="btn-gold px-10 py-4 rounded text-sm font-bold uppercase tracking-widest flex items-center gap-2 disabled:opacity-70">
                  {checkoutMutation.isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : !isAuthenticated ? (
                    <LogIn className="w-4 h-4" />
                  ) : null}
                  {!isAuthenticated ? "Sign In to Enroll — $297" : "Get Instant Access — $297"}
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button onClick={() => navigate("/course/what-are-cfds")}
                  className="px-6 py-3 rounded text-sm font-semibold flex items-center gap-2 transition-colors"
                  style={{ color: "rgba(255,255,255,0.7)", border: "1px solid rgba(255,255,255,0.2)" }}>
                  Preview Module 01 Free
                </button>
              </>
            )}
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px"
              style={{ background: "rgba(201,168,76,0.2)", borderTop: "1px solid rgba(201,168,76,0.2)" }}>
              {[
                { value: "19", label: "Modules" },
                { value: "120", label: "Pages of Content" },
                { value: "40+", label: "Hours of Learning" },
                { value: "100%", label: "Self-Paced" },
              ].map((stat) => (
                <div key={stat.label} className="text-center py-5 px-4"
                  style={{ background: "rgba(13,17,23,0.95)" }}>
                  <div className="text-2xl font-black mb-0.5" style={{ color: "#C9A84C", fontFamily: "'Playfair Display', serif" }}>
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── What You'll Learn ── */}
      <section className="py-24" style={{ background: "#FAFAF7" }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
              Everything You Need to Trade CFDs Professionally
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-6" style={{ background: "#C9A84C" }} />
            <p className="text-lg leading-relaxed" style={{ color: "#555" }}>
              This curriculum was built by a professional trader to give you the exact knowledge 
              and frameworks used in real trading — not watered-down theory.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: "Complete Foundation", desc: "From understanding what CFDs are to setting up your broker, charts, and trading environment from scratch." },
              { icon: Shield, title: "Risk Management System", desc: "The 12% Rule, position sizing, stop loss placement, and the psychological framework to protect your capital." },
              { icon: TrendingUp, title: "Advanced Edge", desc: "Smart Money Concepts, harmonic patterns, multi-timeframe analysis, and institutional order flow reading." },
            ].map((item) => (
              <div key={item.title} className="p-8 rounded-lg bg-white shadow-sm border"
                style={{ borderColor: "#EEE" }}>
                <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5"
                  style={{ background: "rgba(201,168,76,0.1)" }}>
                  <item.icon className="w-6 h-6" style={{ color: "#C9A84C" }} />
                </div>
                <h3 className="text-lg font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
                  {item.title}
                </h3>
                <p className="leading-relaxed text-sm" style={{ color: "#666" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Course Modules Preview ── */}
      <section className="py-24 relative overflow-hidden"
        style={{ background: "#F2F0EB" }}>
        <div className="absolute inset-0 bg-cover bg-center opacity-5"
          style={{ backgroundImage: `url(${MODULES_BG})` }} />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
              The Full Curriculum
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-6" style={{ background: "#C9A84C" }} />
            <p style={{ color: "#666" }}>19 structured modules, building from fundamentals to advanced strategies.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {modules.map((mod) => (
              <div key={mod.id} className="flex items-start gap-4 p-5 bg-white rounded-lg border module-card"
                style={{ borderColor: "#E8E5DE" }}>
                <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-sm font-black"
                  style={{ background: "rgba(201,168,76,0.1)", color: "#C9A84C", fontFamily: "'Playfair Display', serif" }}>
                  {String(mod.id).padStart(2, "0")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-sm leading-tight" style={{ color: "#1A1A2E" }}>
                      {mod.title}
                    </h4>
                    <span className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[mod.tag]}`}>
                      {mod.tag}
                    </span>
                  </div>
                  <p className="text-xs mt-1" style={{ color: "#888" }}>{mod.subtitle}</p>
                </div>
                {!hasAccess && <Lock className="flex-shrink-0 w-4 h-4 mt-0.5" style={{ color: "#CCC" }} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials / Social Proof ── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${TESTIMONIAL_BG})` }} />
        <div className="absolute inset-0" style={{ background: "rgba(13,17,23,0.88)" }} />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}>
              Built by a Real Trader
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-6" style={{ background: "#C9A84C" }} />
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { quote: "The Risk Management module alone changed how I trade. The 12% Rule is now non-negotiable for me.", name: "James T.", role: "Swing Trader" },
              { quote: "Finally a course that explains Smart Money Concepts in plain English. The order block and FVG sections are gold.", name: "Sarah M.", role: "Forex Trader" },
              { quote: "I passed my FTMO challenge after applying the psychology and backtesting frameworks from this course.", name: "David K.", role: "Prop Firm Trader" },
            ].map((t) => (
              <div key={t.name} className="p-6 rounded-lg" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(201,168,76,0.2)" }}>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" style={{ color: "#C9A84C" }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4 italic" style={{ color: "rgba(255,255,255,0.8)" }}>
                  "{t.quote}"
                </p>
                <div>
                  <div className="font-semibold text-sm text-white">{t.name}</div>
                  <div className="text-xs" style={{ color: "#C9A84C" }}>{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-24" style={{ background: "#1A1A2E" }}>
        <div className="container text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-4 text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}>
            Start Trading With Confidence
          </h2>
          <div className="w-16 h-0.5 mx-auto mb-6" style={{ background: "#C9A84C" }} />
          <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.6)" }}>
            One payment. Lifetime access. 19 modules covering everything from your first trade to advanced institutional strategies.
          </p>
          <div className="flex flex-col items-center gap-4">
            {hasAccess ? (
              <button onClick={handleViewCourse}
                className="btn-gold px-12 py-5 rounded text-sm font-bold uppercase tracking-widest">
                Go to My Course
              </button>
            ) : (
              <>
                <button onClick={handleEnroll} disabled={checkoutMutation.isPending || authLoading}
                  className="btn-gold px-12 py-5 rounded text-sm font-bold uppercase tracking-widest flex items-center gap-2 disabled:opacity-70">
                  {checkoutMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : !isAuthenticated ? <LogIn className="w-4 h-4" /> : null}
                  {!isAuthenticated ? "Sign In to Enroll — $297" : "Enroll Now — $297"}
                </button>
                <div className="flex items-center gap-6 text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {["Lifetime Access", "Instant Download", "Mobile Friendly"].map((f) => (
                    <span key={f} className="flex items-center gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5" style={{ color: "#C9A84C" }} />
                      {f}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 border-t" style={{ background: "#0D1117", borderColor: "rgba(201,168,76,0.15)" }}>
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" style={{ color: "#C9A84C" }} />
            <span className="text-sm font-bold text-white">RiskRight FX</span>
          </div>
          <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.3)" }}>
            Educational purposes only. CFD trading involves significant risk of loss. Not financial advice.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            © 2026 @riskrightfx
          </p>
        </div>
      </footer>
    </div>
  );
}
