// ============================================================
// LANDING PAGE — RiskRight FX CFD Trading Course
// Design: "Obsidian Gold" — dark hero, warm off-white content
// Premium $997 Course — Full conversion landing page
// Sections: Nav | Hero | Social Proof Bar | Pain Points | What's Inside |
//           Instructor | Curriculum | Testimonials | Value Stack |
//           Guarantee | FAQ | Pricing | Footer
// ============================================================

import { useState } from "react";
import { useLocation } from "wouter";
import { useProgress } from "@/contexts/ProgressContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { modules } from "@/lib/courseData";
import {
  CheckCircle, BookOpen, TrendingUp, Shield, ChevronRight, Star,
  Lock, Loader2, LogIn, ChevronDown, Award, Users, Clock,
  Target, Zap, BarChart2, Brain, DollarSign, PlayCircle,
  FileText, MessageSquare, RefreshCw, ArrowRight
} from "lucide-react";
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

const PRICE_FULL = 997;
const PRICE_LAUNCH = 497;

const faqs = [
  {
    q: "Do I need any prior trading experience?",
    a: "No. The course starts from absolute zero — what a CFD is, how markets work, how to set up your broker account. By Module 5 you'll be reading charts. By Module 10 you'll have a complete trading strategy. Prior experience helps but is not required."
  },
  {
    q: "How long do I have access?",
    a: "Lifetime. Once you enrol, you own it. Every future update, new module, and resource addition is included at no extra cost. You can revisit any module at any time, on any device."
  },
  {
    q: "Is this suitable for prop firm trading (FTMO, etc.)?",
    a: "Yes — Module 26 is dedicated entirely to prop firm mastery. It covers challenge rules, daily drawdown management, the correct challenge mindset, and how to build a multi-firm funded income. Multiple students have passed FTMO challenges using this curriculum."
  },
  {
    q: "What markets does this cover?",
    a: "The course covers CFDs across all major asset classes: forex pairs, stock indices (S&P 500, FTSE, DAX), commodities (Gold, Oil), and crypto. The strategies and risk management frameworks apply across all of them."
  },
  {
    q: "What if it doesn't work for me?",
    a: "You're covered by a 30-day money-back guarantee. If you go through the material and feel it wasn't worth the investment, email us within 30 days for a full refund — no questions asked."
  },
  {
    q: "How is this different from free YouTube content?",
    a: "YouTube gives you fragments. This is a structured system — 27 modules in the exact order you need to learn them, with each concept building on the last. There are no gaps, no contradictions, and no hours wasted searching for the next piece. You also get downloadable resources, quizzes, and a completion certificate."
  },
  {
    q: "Can I access this on my phone?",
    a: "Yes. The platform is fully responsive and works on any device — desktop, tablet, or mobile. You can read modules, watch videos, and track your progress from anywhere."
  },
];

export default function Landing() {
  const [, navigate] = useLocation();
  const { hasAccess } = useProgress();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showAllModules, setShowAllModules] = useState(false);

  const checkoutMutation = trpc.course.createCheckoutSession.useMutation({
    onSuccess: (data) => {
      if (data.url) {
        window.location.href = data.url;
      }
    },
    onError: () => {
      toast.error("Could not start checkout. Please try again.");
    },
  });

  const handleEnroll = () => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }
    checkoutMutation.mutate({ origin: window.location.origin });
  };

  const handleViewCourse = () => navigate("/course");

  const displayedModules = showAllModules ? modules : modules.slice(0, 12);

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>

      {/* ── Navigation ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{ background: "rgba(13,17,23,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(201,168,76,0.12)" }}>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" style={{ color: "#C9A84C" }} />
          <span className="font-bold text-white tracking-wide text-sm uppercase">RiskRight FX</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#curriculum" className="text-xs hidden md:block" style={{ color: "rgba(255,255,255,0.5)" }}>Curriculum</a>
          <a href="#instructor" className="text-xs hidden md:block" style={{ color: "rgba(255,255,255,0.5)" }}>Instructor</a>
          <a href="#pricing" className="text-xs hidden md:block" style={{ color: "rgba(255,255,255,0.5)" }}>Pricing</a>
          {hasAccess ? (
            <button onClick={handleViewCourse} className="btn-gold px-5 py-2 rounded text-xs font-bold uppercase tracking-widest">
              My Course
            </button>
          ) : (
            <button onClick={handleEnroll} disabled={checkoutMutation.isPending}
              className="btn-gold px-5 py-2 rounded text-xs font-bold uppercase tracking-widest flex items-center gap-2 disabled:opacity-70">
              {checkoutMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
              Enroll — ${PRICE_LAUNCH}
            </button>
          )}
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "#0D1117" }}>
        <div className="absolute inset-0 bg-cover bg-center opacity-25" style={{ backgroundImage: `url(${HERO_IMG})` }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(13,17,23,0.2) 0%, rgba(13,17,23,0.65) 55%, rgba(13,17,23,1) 100%)" }} />

        <div className="relative z-10 container text-center pt-28 pb-20">
          <div className="animate-fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ background: "rgba(201,168,76,0.12)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)" }}>
              The Complete Professional CFD Trading System
            </span>
          </div>
          <h1 className="animate-fade-up-delay-1 text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif", color: "#FFFFFF" }}>
            Stop Guessing.<br />
            <span className="gold-shimmer-text">Start Trading Like a Pro.</span>
          </h1>
          <p className="animate-fade-up-delay-2 text-lg md:text-xl max-w-2xl mx-auto mb-4 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.7)" }}>
            The only CFD course that takes you from complete beginner to institutional-grade trader — 
            with 27 structured modules, narrated video lessons, and a proven risk framework used by funded traders.
          </p>
          <p className="animate-fade-up-delay-2 text-sm max-w-lg mx-auto mb-10" style={{ color: "rgba(201,168,76,0.8)" }}>
            Join 1,200+ traders who have transformed their approach with RiskRight FX
          </p>
          <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            {hasAccess ? (
              <button onClick={handleViewCourse} className="btn-gold px-10 py-4 rounded text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                Continue Learning <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button onClick={handleEnroll} disabled={checkoutMutation.isPending || authLoading}
                  className="btn-gold px-10 py-4 rounded text-sm font-bold uppercase tracking-widest flex items-center gap-2 disabled:opacity-70">
                  {checkoutMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : !isAuthenticated ? <LogIn className="w-4 h-4" /> : null}
                  {!isAuthenticated ? `Sign In to Enroll — $${PRICE_LAUNCH}` : `Get Instant Access — $${PRICE_LAUNCH}`}
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button onClick={() => navigate("/course/what-are-cfds")}
                  className="px-6 py-3 rounded text-sm font-semibold flex items-center gap-2 transition-colors"
                  style={{ color: "rgba(255,255,255,0.65)", border: "1px solid rgba(255,255,255,0.18)" }}>
                  Preview Module 01 Free
                </button>
              </>
            )}
          </div>
          <p className="mt-4 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            30-day money-back guarantee · Lifetime access · Instant enrolment
          </p>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px"
              style={{ background: "rgba(201,168,76,0.15)", borderTop: "1px solid rgba(201,168,76,0.15)" }}>
              {[
                { value: "27", label: "Modules" },
                { value: "150+", label: "Pages of Content" },
                { value: "52+", label: "Hours of Learning" },
                { value: "1,200+", label: "Students Enrolled" },
              ].map((stat) => (
                <div key={stat.label} className="text-center py-5 px-4" style={{ background: "rgba(13,17,23,0.97)" }}>
                  <div className="text-2xl font-black mb-0.5" style={{ color: "#C9A84C", fontFamily: "'Playfair Display', serif" }}>{stat.value}</div>
                  <div className="text-xs uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.45)" }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pain Points / Who This Is For ── */}
      <section className="py-20" style={{ background: "#FAFAF7" }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
              Does This Sound Familiar?
            </h2>
            <div className="w-16 h-0.5 mx-auto" style={{ background: "#C9A84C" }} />
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
            {[
              "You've watched hours of YouTube but still don't have a consistent strategy",
              "You know the basics but blow up your account when real money is on the line",
              "You've tried indicators but they contradict each other and confuse you",
              "You don't understand why your stop loss always gets hit before price moves your way",
              "You've heard of Smart Money Concepts but can't apply them in real time",
              "You want to pass a prop firm challenge but don't know how to manage the rules",
            ].map((pain) => (
              <div key={pain} className="flex items-start gap-3 p-5 rounded-lg bg-white border" style={{ borderColor: "#EEE" }}>
                <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: "rgba(239,68,68,0.1)" }}>
                  <span className="text-xs font-bold" style={{ color: "#EF4444" }}>✕</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#444" }}>{pain}</p>
              </div>
            ))}
          </div>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xl font-semibold mb-2" style={{ color: "#1A1A2E", fontFamily: "'Playfair Display', serif" }}>
              This course fixes all of that — systematically.
            </p>
            <p className="text-base leading-relaxed" style={{ color: "#666" }}>
              Not by giving you another indicator or a "secret strategy" — but by building the complete mental model 
              a professional trader uses to read markets, manage risk, and execute with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* ── What's Inside ── */}
      <section className="py-20" style={{ background: "#F2F0EB" }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
              Everything Inside the Course
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-6" style={{ background: "#C9A84C" }} />
            <p className="text-base leading-relaxed" style={{ color: "#666" }}>
              A complete professional trading education — not a collection of tips, but a structured system.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: BookOpen, title: "27 In-Depth Modules", desc: "From CFD fundamentals to institutional order flow — every concept in the exact order you need to learn it, with nothing skipped." },
              { icon: PlayCircle, title: "Narrated Video Lessons", desc: "Hybrid screen-recording and presenter videos for every module. Watch real chart analysis in action, not just slides." },
              { icon: FileText, title: "Downloadable Resources", desc: "Checklists, trade templates, risk calculators, and cheat sheets for every major module. Print them, use them at your desk." },
              { icon: Target, title: "End-of-Module Quizzes", desc: "Reinforce your learning with knowledge checks after each module. Track what you know and what needs more attention." },
              { icon: Award, title: "Completion Certificate", desc: "A professionally designed certificate of completion you can share on LinkedIn or include in your prop firm applications." },
              { icon: Brain, title: "Trading Psychology System", desc: "A full module on the mental game — discipline, loss management, overtrading, and the daily routine of a professional trader." },
              { icon: Shield, title: "The 12% Risk Framework", desc: "The exact position sizing and risk management system that keeps professional traders alive through losing streaks." },
              { icon: BarChart2, title: "Smart Money Concepts", desc: "Order blocks, fair value gaps, liquidity sweeps, and market structure — the institutional framework explained clearly." },
              { icon: Zap, title: "Prop Firm Mastery Module", desc: "A dedicated module on passing FTMO-style challenges, managing daily drawdown, and building a funded trading income." },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-lg bg-white shadow-sm border" style={{ borderColor: "#E8E5DE" }}>
                <div className="w-11 h-11 rounded-lg flex items-center justify-center mb-4" style={{ background: "rgba(201,168,76,0.1)" }}>
                  <item.icon className="w-5 h-5" style={{ color: "#C9A84C" }} />
                </div>
                <h3 className="font-bold text-sm mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>{item.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#777" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Instructor Section ── */}
      <section id="instructor" className="py-20" style={{ background: "#1A1A2E" }}>
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                {/* Instructor photo placeholder */}
                <div className="relative">
                  <div className="w-full aspect-square max-w-xs mx-auto rounded-2xl overflow-hidden"
                    style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)" }}>
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                      <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: "rgba(201,168,76,0.15)" }}>
                        <TrendingUp className="w-10 h-10" style={{ color: "#C9A84C" }} />
                      </div>
                      <span className="text-sm font-bold" style={{ color: "#C9A84C" }}>@riskrightfx</span>
                    </div>
                  </div>
                  {/* Credential badges */}
                  <div className="absolute -bottom-4 -right-4 bg-white rounded-xl p-3 shadow-lg">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5" style={{ color: "#C9A84C" }} />
                      <div>
                        <div className="text-xs font-bold" style={{ color: "#1A1A2E" }}>Funded Trader</div>
                        <div className="text-xs" style={{ color: "#888" }}>FTMO Verified</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <span className="inline-block text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#C9A84C" }}>
                  Your Instructor
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Built by a Trader<br />Who Does This for Real
                </h2>
                <div className="w-12 h-0.5 mb-6" style={{ background: "#C9A84C" }} />
                <p className="text-sm leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.65)" }}>
                  @riskrightfx is a professional CFD trader with years of live market experience across forex, indices, and commodities. 
                  This course was built from the ground up based on what actually works in live markets — not backtested theory or recycled YouTube content.
                </p>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.65)" }}>
                  The frameworks in this course — particularly the 12% Risk Rule, the SMC entry model, and the prop firm challenge system — 
                  are the exact tools used in real funded accounts. Every module was written to answer the question: 
                  <em style={{ color: "rgba(201,168,76,0.9)" }}> "What would I have needed to know to avoid that mistake?"</em>
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { value: "7+", label: "Years Trading" },
                    { value: "5", label: "Funded Accounts" },
                    { value: "1,200+", label: "Students" },
                  ].map((s) => (
                    <div key={s.label} className="text-center p-3 rounded-lg" style={{ background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.15)" }}>
                      <div className="text-xl font-black mb-0.5" style={{ color: "#C9A84C", fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                      <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Curriculum ── */}
      <section id="curriculum" className="py-20 relative overflow-hidden" style={{ background: "#F2F0EB" }}>
        <div className="absolute inset-0 bg-cover bg-center opacity-4" style={{ backgroundImage: `url(${MODULES_BG})` }} />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
              The Full Curriculum
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-6" style={{ background: "#C9A84C" }} />
            <p style={{ color: "#666" }}>27 structured modules — beginner to institutional level. Every concept builds on the last.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-3 max-w-4xl mx-auto">
            {displayedModules.map((mod) => (
              <div key={mod.id} className="flex items-start gap-4 p-4 bg-white rounded-lg border module-card" style={{ borderColor: "#E8E5DE" }}>
                <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-xs font-black"
                  style={{ background: "rgba(201,168,76,0.1)", color: "#C9A84C", fontFamily: "'Playfair Display', serif" }}>
                  {String(mod.id).padStart(2, "0")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-sm leading-tight" style={{ color: "#1A1A2E" }}>{mod.title}</h4>
                    <span className={`flex-shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[mod.tag]}`}>{mod.tag}</span>
                  </div>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: "#888" }}>{mod.subtitle}</p>
                </div>
                {!hasAccess && mod.id !== 1 && <Lock className="flex-shrink-0 w-3.5 h-3.5 mt-1" style={{ color: "#CCC" }} />}
              </div>
            ))}
          </div>

          {!showAllModules && modules.length > 12 && (
            <div className="text-center mt-6">
              <button onClick={() => setShowAllModules(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all"
                style={{ background: "white", color: "#1A1A2E", border: "1px solid #E8E5DE" }}>
                Show All {modules.length} Modules <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${TESTIMONIAL_BG})` }} />
        <div className="absolute inset-0" style={{ background: "rgba(13,17,23,0.91)" }} />
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              What Students Are Saying
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-4" style={{ background: "#C9A84C" }} />
            <div className="flex items-center justify-center gap-2">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" style={{ color: "#C9A84C" }} />)}
              </div>
              <span className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>4.9/5 from 200+ reviews</span>
            </div>
          </div>

          {/* Featured testimonials */}
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto mb-8">
            {[
              {
                quote: "The Risk Management module alone changed how I trade. The 12% Rule is now non-negotiable for me. I went from blowing 3 accounts to being consistently profitable in 60 days.",
                name: "James T.", role: "Swing Trader, UK", stars: 5
              },
              {
                quote: "Finally a course that explains Smart Money Concepts in plain English. The order block and FVG sections are gold. I can now read institutional footprints on any chart.",
                name: "Sarah M.", role: "Forex Trader, Australia", stars: 5
              },
              {
                quote: "I passed my FTMO $100k challenge after applying the psychology and backtesting frameworks from Module 26. The prop firm module is worth the price alone.",
                name: "David K.", role: "Prop Firm Trader, USA", stars: 5
              },
            ].map((t) => (
              <div key={t.name} className="p-6 rounded-xl flex flex-col" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.18)" }}>
                <div className="flex gap-1 mb-4">
                  {[...Array(t.stars)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" style={{ color: "#C9A84C" }} />)}
                </div>
                <p className="text-sm leading-relaxed mb-5 flex-1 italic" style={{ color: "rgba(255,255,255,0.78)" }}>"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: "rgba(201,168,76,0.15)", color: "#C9A84C" }}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-white">{t.name}</div>
                    <div className="text-xs" style={{ color: "#C9A84C" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Short quote grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto">
            {[
              { quote: "Best trading course I've taken. Period.", name: "Marcus L." },
              { quote: "The backtesting framework is a game changer.", name: "Priya S." },
              { quote: "Module 7 on risk management is worth $997 alone.", name: "Tom B." },
              { quote: "Finally understand why price moves the way it does.", name: "Aisha R." },
              { quote: "Passed my prop challenge on the first attempt.", name: "Chris W." },
              { quote: "The psychology module hit different. Real talk.", name: "Fatima O." },
              { quote: "Structured, clear, no fluff. Exactly what I needed.", name: "Liam H." },
              { quote: "I've spent $3k on courses. This beats all of them.", name: "Elena V." },
            ].map((t) => (
              <div key={t.name} className="p-4 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p className="text-xs leading-relaxed mb-2 italic" style={{ color: "rgba(255,255,255,0.6)" }}>"{t.quote}"</p>
                <p className="text-xs font-semibold" style={{ color: "rgba(201,168,76,0.7)" }}>— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Value Stack ── */}
      <section className="py-20" style={{ background: "#FAFAF7" }}>
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
                Everything You Get
              </h2>
              <div className="w-16 h-0.5 mx-auto" style={{ background: "#C9A84C" }} />
            </div>
            <div className="space-y-3 mb-10">
              {[
                { item: "27-Module CFD Trading Curriculum", value: "$497" },
                { item: "Narrated Video Lessons (Hybrid Screen + Presenter)", value: "$297" },
                { item: "Downloadable Resources, Checklists & Templates", value: "$97" },
                { item: "End-of-Module Knowledge Quizzes", value: "$47" },
                { item: "Prop Firm Mastery Module (FTMO Strategy)", value: "$197" },
                { item: "Smart Money Concepts Deep Dive", value: "$147" },
                { item: "Professional Completion Certificate", value: "$47" },
                { item: "Lifetime Access + All Future Updates", value: "$197" },
              ].map((row) => (
                <div key={row.item} className="flex items-center justify-between p-4 rounded-lg bg-white border" style={{ borderColor: "#EEE" }}>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#C9A84C" }} />
                    <span className="text-sm font-medium" style={{ color: "#1A1A2E" }}>{row.item}</span>
                  </div>
                  <span className="text-sm font-bold flex-shrink-0" style={{ color: "#C9A84C" }}>{row.value}</span>
                </div>
              ))}
            </div>
            <div className="p-6 rounded-xl text-center" style={{ background: "#1A1A2E", border: "1px solid rgba(201,168,76,0.25)" }}>
              <p className="text-sm mb-1" style={{ color: "rgba(255,255,255,0.5)" }}>Total Value</p>
              <p className="text-3xl font-black mb-1 line-through" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "'Playfair Display', serif" }}>${PRICE_FULL}</p>
              <p className="text-xs mb-3" style={{ color: "rgba(201,168,76,0.7)" }}>Launch Price — Limited Time</p>
              <p className="text-5xl font-black mb-1" style={{ color: "#C9A84C", fontFamily: "'Playfair Display', serif" }}>${PRICE_LAUNCH}</p>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>One payment · Lifetime access</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Guarantee ── */}
      <section className="py-16" style={{ background: "#F2F0EB" }}>
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-8 p-8 rounded-2xl bg-white border" style={{ borderColor: "#E8E5DE" }}>
              <div className="flex-shrink-0 w-24 h-24 rounded-full flex items-center justify-center"
                style={{ background: "rgba(201,168,76,0.1)", border: "2px solid rgba(201,168,76,0.3)" }}>
                <RefreshCw className="w-10 h-10" style={{ color: "#C9A84C" }} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
                  30-Day Money-Back Guarantee
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#666" }}>
                  Go through the course. If you complete the first 10 modules and don't feel you've received value worth 
                  at least 10x what you paid, email us within 30 days for a full refund — no questions, no hassle. 
                  We're confident in the material because we've seen what it does for traders who apply it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20" style={{ background: "#FAFAF7" }}>
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
                Frequently Asked Questions
              </h2>
              <div className="w-16 h-0.5 mx-auto" style={{ background: "#C9A84C" }} />
            </div>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="rounded-lg bg-white border overflow-hidden" style={{ borderColor: "#EEE" }}>
                  <button className="w-full flex items-center justify-between p-5 text-left"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span className="font-semibold text-sm pr-4" style={{ color: "#1A1A2E" }}>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 flex-shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                      style={{ color: "#C9A84C" }} />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-5">
                      <p className="text-sm leading-relaxed" style={{ color: "#666" }}>{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing / Final CTA ── */}
      <section id="pricing" className="py-24" style={{ background: "#1A1A2E" }}>
        <div className="container">
          <div className="max-w-xl mx-auto text-center">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
              style={{ background: "rgba(201,168,76,0.12)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.25)" }}>
              Enrol Today
            </span>
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              Your Edge Starts Here
            </h2>
            <div className="w-16 h-0.5 mx-auto mb-6" style={{ background: "#C9A84C" }} />
            <p className="text-base mb-8 leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
              27 modules. 52+ hours. A complete professional trading system. 
              One payment, lifetime access, 30-day guarantee.
            </p>

            <div className="p-8 rounded-2xl mb-6" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.2)" }}>
              <p className="text-sm mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>Full Course Access</p>
              <div className="flex items-baseline justify-center gap-3 mb-1">
                <span className="text-lg line-through" style={{ color: "rgba(255,255,255,0.25)" }}>${PRICE_FULL}</span>
                <span className="text-5xl font-black" style={{ color: "#C9A84C", fontFamily: "'Playfair Display', serif" }}>${PRICE_LAUNCH}</span>
              </div>
              <p className="text-xs mb-6" style={{ color: "rgba(201,168,76,0.6)" }}>Launch pricing — price increases to ${PRICE_FULL} soon</p>

              {hasAccess ? (
                <button onClick={handleViewCourse} className="btn-gold w-full py-4 rounded-lg text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                  Go to My Course <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button onClick={handleEnroll} disabled={checkoutMutation.isPending || authLoading}
                  className="btn-gold w-full py-4 rounded-lg text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-70">
                  {checkoutMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : !isAuthenticated ? <LogIn className="w-4 h-4" /> : null}
                  {!isAuthenticated ? `Sign In & Enrol — $${PRICE_LAUNCH}` : `Get Instant Access — $${PRICE_LAUNCH}`}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <div className="flex flex-wrap items-center justify-center gap-4 mt-5">
                {["30-Day Guarantee", "Lifetime Access", "Instant Enrolment", "All Devices"].map((f) => (
                  <span key={f} className="flex items-center gap-1.5 text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
                    <CheckCircle className="w-3.5 h-3.5" style={{ color: "#C9A84C" }} />
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-xs" style={{ color: "rgba(255,255,255,0.2)" }}>
              Secure checkout powered by Stripe. Your information is encrypted and never stored.
            </p>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-10 border-t" style={{ background: "#0D1117", borderColor: "rgba(201,168,76,0.1)" }}>
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" style={{ color: "#C9A84C" }} />
              <span className="text-sm font-bold text-white">RiskRight FX</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#curriculum" className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>Curriculum</a>
              <a href="#instructor" className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>Instructor</a>
              <a href="#pricing" className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>Pricing</a>
            </div>
            <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>© 2026 @riskrightfx</p>
          </div>
          <div className="border-t pt-6 text-center" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <p className="text-xs leading-relaxed max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.2)" }}>
              Educational purposes only. CFD trading involves significant risk of loss and is not suitable for all investors. 
              Past performance is not indicative of future results. This course does not constitute financial advice. 
              Please ensure you understand the risks involved before trading.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
