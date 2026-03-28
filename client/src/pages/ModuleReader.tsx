// MODULE READER — RiskRight FX CFD Trading Course
// Design: "Obsidian Gold" — clean editorial reading experience
// Features: paginated content (matching Canva slide count), video player, key points, prev/next nav
// ============================================================

import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useProgress } from "@/contexts/ProgressContext";
import { getModuleBySlug, modules } from "@/lib/courseData";
import { TrendingUp, ChevronLeft, ChevronRight, CheckCircle, Circle, BookOpen, PlayCircle } from "lucide-react";
import ModuleQuiz from "@/components/ModuleQuiz";
import { getQuizByModuleId } from "@/lib/quizData";
import ChartSlideViewer from "@/components/ChartSlideViewer";

const TAG_COLORS: Record<string, string> = {
  Beginner: "bg-emerald-100 text-emerald-800",
  Intermediate: "bg-amber-100 text-amber-800",
  Advanced: "bg-rose-100 text-rose-800",
};

export default function ModuleReader() {
  const params = useParams<{ slug: string }>();
  const [, navigate] = useLocation();
  const { isComplete, toggleComplete, hasAccess, canAccessModule, progressPercent, getLastPage, setLastPage } = useProgress();
  const [currentPage, setCurrentPage] = useState(0);

  // Restore last-read page when module loads
  useEffect(() => {
    const mod = getModuleBySlug(params.slug);
    if (mod) {
      const saved = getLastPage(mod.id);
      setCurrentPage(saved);
    } else {
      setCurrentPage(0);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [params.slug]);

  const mod = getModuleBySlug(params.slug);

  // Allow access if module is free preview OR user has paid
  if (mod && !canAccessModule(mod.id)) {
    navigate("/");
    return null;
  }

  if (!mod && !hasAccess) {
    navigate("/");
    return null;
  }
  if (!mod) {
    navigate("/course");
    return null;
  }

  const currentIndex = modules.findIndex((m) => m.slug === mod.slug);
  const prevModule = currentIndex > 0 ? modules[currentIndex - 1] : null;
  const nextModule = currentIndex < modules.length - 1 ? modules[currentIndex + 1] : null;
  const done = isComplete(mod.id);
  const totalPages = mod.pages.length;
  const page = mod.pages[currentPage];
  const isLastPage = currentPage === totalPages - 1;
  const isFirstPage = currentPage === 0;

  const goToPage = (idx: number) => {
    setCurrentPage(idx);
    setLastPage(mod.id, idx);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen" style={{ background: "#FAFAF7", fontFamily: "'Source Sans 3', sans-serif" }}>
      {/* ── Top Navigation ── */}
      <nav className="sticky top-0 z-40 border-b"
        style={{ background: "rgba(250,250,247,0.95)", backdropFilter: "blur(8px)", borderColor: "#E8E5DE" }}>
        <div className="container flex items-center justify-between py-3 gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button onClick={() => navigate("/course")}
              className="flex items-center gap-1.5 text-xs flex-shrink-0"
              style={{ color: "#888" }}>
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">All Modules</span>
            </button>
            <div className="w-px h-4 flex-shrink-0" style={{ background: "#DDD" }} />
            <div className="flex items-center gap-2 min-w-0">
              <TrendingUp className="w-4 h-4 flex-shrink-0" style={{ color: "#C9A84C" }} />
              <span className="text-xs font-semibold truncate" style={{ color: "#1A1A2E" }}>
                Module {String(mod.id).padStart(2, "0")}: {mod.title}
              </span>
            </div>
          </div>
          {/* Progress pill */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-24 h-1.5 rounded-full overflow-hidden" style={{ background: "#E8E5DE" }}>
                <div className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%`, background: "#C9A84C" }} />
              </div>
              <span className="text-xs font-semibold" style={{ color: "#C9A84C" }}>{progressPercent}%</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="container py-10">
        <div className="max-w-3xl mx-auto">
          {/* ── Module Header ── */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-5xl font-black leading-none" style={{ fontFamily: "'Playfair Display', serif", color: "#E8E5DE" }}>
                {String(mod.id).padStart(2, "0")}
              </span>
              <div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[mod.tag]}`}>
                  {mod.tag}
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <BookOpen className="w-3.5 h-3.5" style={{ color: "#AAA" }} />
                  <span className="text-xs" style={{ color: "#AAA" }}>{totalPages} pages</span>
                  {mod.videoUrl && (
                    <span className="flex items-center gap-1 text-xs" style={{ color: "#C9A84C" }}>
                      <PlayCircle className="w-3.5 h-3.5" />
                      Video
                    </span>
                  )}
                </div>
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
              {mod.title}
            </h1>
            <p className="text-lg" style={{ color: "#888" }}>{mod.subtitle}</p>
            <div className="w-12 h-0.5 mt-4" style={{ background: "#C9A84C" }} />
          </div>

          {/* ── Video Player (page 1 only) ── */}
          {mod.videoUrl && currentPage === 0 && (
            <div className="mb-8 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(201,168,76,0.25)", background: "#0D0D1A" }}>
              <div className="flex items-center gap-2 px-4 py-2.5" style={{ background: "rgba(201,168,76,0.08)", borderBottom: "1px solid rgba(201,168,76,0.15)" }}>
                <div className="w-2 h-2 rounded-full" style={{ background: "#C9A84C" }} />
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#C9A84C" }}>Module Video</span>
              </div>
              <video
                key={mod.videoUrl}
                controls
                preload="metadata"
                className="w-full block"
                style={{ maxHeight: "420px", background: "#000" }}
              >
                <source src={mod.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          )}

          {/* ── Page Navigation Bar ── */}
          <div className="flex items-center gap-2 mb-8 flex-wrap">
            {mod.pages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToPage(idx)}
                className="flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all duration-200"
                style={idx === currentPage
                  ? { background: "#1A1A2E", color: "#C9A84C", border: "1px solid #C9A84C" }
                  : { background: "white", color: "#AAA", border: "1px solid #E8E5DE" }}
              >
                {idx + 1}
              </button>
            ))}
            <span className="text-xs ml-2" style={{ color: "#AAA" }}>
              Page {currentPage + 1} of {totalPages}
            </span>
          </div>

          {/* ── Page Content ── */}
          <div className="mb-10 p-6 rounded-xl bg-white" style={{ border: "1px solid #E8E5DE", minHeight: "280px" }}>
            <h2 className="text-xl font-bold mb-5" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
              {page.title}
            </h2>
            {page.body.split("\n\n").map((paragraph, i) => (
              <p key={i} className="mb-5 leading-relaxed text-base" style={{ color: "#333", lineHeight: "1.85" }}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* ── In-page Prev / Next ── */}
          <div className="flex items-center justify-between mb-10 gap-4">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={isFirstPage}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 disabled:opacity-30"
              style={{ border: "1px solid #E8E5DE", background: "white", color: "#1A1A2E" }}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous Page
            </button>

            {isLastPage ? (
              <button
                onClick={() => toggleComplete(mod.id)}
                className="flex items-center gap-2.5 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200"
                style={done
                  ? { background: "rgba(201,168,76,0.1)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.4)" }
                  : { background: "#1A1A2E", color: "white", border: "1px solid transparent" }}>
                {done
                  ? <><CheckCircle className="w-5 h-5" style={{ color: "#C9A84C" }} /> Module Complete</>
                  : <><Circle className="w-5 h-5" /> Mark as Complete</>}
              </button>
            ) : (
              <button
                onClick={() => goToPage(currentPage + 1)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                style={{ background: "#1A1A2E", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)" }}
              >
                Next Page
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* ── Key Points (last page only) ── */}
          {isLastPage && (
            <div className="mb-12 p-6 rounded-lg" style={{ background: "#1A1A2E", border: "1px solid rgba(201,168,76,0.2)" }}>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-5" style={{ color: "#C9A84C" }}>
                Key Takeaways
              </h3>
              <ul className="space-y-3">
                {mod.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)" }}>
                      <span className="text-xs font-bold" style={{ color: "#C9A84C" }}>{i + 1}</span>
                    </div>
                    <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.8)" }}>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Chart Analysis Slides (last page only, if module has them) ── */}
          {isLastPage && mod.chartSlides && mod.chartSlides.length > 0 && (
            <ChartSlideViewer slides={mod.chartSlides} />
          )}

          {/* ── Module Quiz (last page only) ── */}
          {isLastPage && (() => {
            const quiz = getQuizByModuleId(mod.id);
            return quiz ? (
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-0.5" style={{ background: "#C9A84C" }} />
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#C9A84C" }}>Knowledge Check</span>
                  <div className="flex-1 h-0.5" style={{ background: "#E8E5DE" }} />
                </div>
                <ModuleQuiz
                  quiz={quiz}
                  moduleName={mod.title}
                  onComplete={() => {
                    if (!done) toggleComplete(mod.id);
                  }}
                />
              </div>
            ) : null;
          })()}

          {/* ── Module Prev / Next Navigation ── */}
          <div className="grid grid-cols-2 gap-4 pt-8 border-t" style={{ borderColor: "#E8E5DE" }}>
            {prevModule ? (
              <button onClick={() => navigate(`/course/${prevModule.slug}`)}
                className="flex items-center gap-3 p-4 rounded-lg text-left transition-all duration-200 hover:border-amber-300"
                style={{ border: "1px solid #E8E5DE", background: "white" }}>
                <ChevronLeft className="w-5 h-5 flex-shrink-0" style={{ color: "#C9A84C" }} />
                <div className="min-w-0">
                  <p className="text-xs mb-0.5" style={{ color: "#AAA" }}>Previous Module</p>
                  <p className="text-sm font-semibold truncate" style={{ color: "#1A1A2E" }}>{prevModule.title}</p>
                </div>
              </button>
            ) : <div />}

            {nextModule ? (
              <button onClick={() => navigate(`/course/${nextModule.slug}`)}
                className="flex items-center justify-end gap-3 p-4 rounded-lg text-right transition-all duration-200 hover:border-amber-300"
                style={{ border: "1px solid #E8E5DE", background: "white" }}>
                <div className="min-w-0">
                  <p className="text-xs mb-0.5" style={{ color: "#AAA" }}>Next Module</p>
                  <p className="text-sm font-semibold truncate" style={{ color: "#1A1A2E" }}>{nextModule.title}</p>
                </div>
                <ChevronRight className="w-5 h-5 flex-shrink-0" style={{ color: "#C9A84C" }} />
              </button>
            ) : <div />}
          </div>
        </div>
      </div>
    </div>
  );
}
