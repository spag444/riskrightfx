// MODULE READER — RiskRight FX CFD Trading Course
// Premium redesign: sidebar nav, estimated read time, notes panel, completion celebration
// ============================================================

import { useState, useEffect, useRef } from "react";
import { useLocation, useParams } from "wouter";
import { useProgress } from "@/contexts/ProgressContext";
import { getModuleBySlug, modules, getModuleNumber } from "@/lib/courseData";
import {
  TrendingUp, ChevronLeft, ChevronRight, CheckCircle, Circle,
  BookOpen, PlayCircle, Menu, X, Clock, StickyNote, ChevronDown,
  Lock, Award
} from "lucide-react";
import ModuleQuiz from "@/components/ModuleQuiz";
import { getQuizByModuleId } from "@/lib/quizData";
import ChartSlideViewer from "@/components/ChartSlideViewer";

const TAG_COLORS: Record<string, string> = {
  Beginner: "bg-emerald-100 text-emerald-800",
  Intermediate: "bg-amber-100 text-amber-800",
  Advanced: "bg-rose-100 text-rose-800",
};

// Estimate reading time: ~200 words per minute
function estimateReadTime(pages: { body: string }[]): number {
  const totalWords = pages.reduce((acc, p) => acc + p.body.split(/\s+/).length, 0);
  return Math.max(1, Math.round(totalWords / 200));
}

export default function ModuleReader() {
  const params = useParams<{ slug: string }>();
  const [, navigate] = useLocation();
  const { isComplete, toggleComplete, hasAccess, canAccessModule, progressPercent, completedModules, getLastPage, setLastPage } = useProgress();
  const [currentPage, setCurrentPage] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [showCompletion, setShowCompletion] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Load saved note for this module
  useEffect(() => {
    const mod = getModuleBySlug(params.slug);
    if (mod) {
      const saved = localStorage.getItem(`note_${mod.id}`);
      setNoteText(saved || "");
    }
  }, [params.slug]);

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
    setSidebarOpen(false);
  }, [params.slug]);

  const mod = getModuleBySlug(params.slug);

  if (mod && !canAccessModule(mod.id)) { navigate("/"); return null; }
  if (!mod && !hasAccess) { navigate("/"); return null; }
  if (!mod) { navigate("/course"); return null; }

  const currentIndex = modules.findIndex((m) => m.slug === mod.slug);
  const prevModule = currentIndex > 0 ? modules[currentIndex - 1] : null;
  const nextModule = currentIndex < modules.length - 1 ? modules[currentIndex + 1] : null;
  const done = isComplete(mod.id);
  const totalPages = mod.pages.length;
  const page = mod.pages[currentPage];
  const isLastPage = currentPage === totalPages - 1;
  const isFirstPage = currentPage === 0;
  const readTime = estimateReadTime(mod.pages);
  const quiz = getQuizByModuleId(mod.id);

  const goToPage = (idx: number) => {
    setCurrentPage(idx);
    setLastPage(mod.id, idx);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMarkComplete = () => {
    if (!done) {
      setShowCompletion(true);
      setTimeout(() => setShowCompletion(false), 3000);
    }
    toggleComplete(mod.id);
  };

  const saveNote = (text: string) => {
    setNoteText(text);
    localStorage.setItem(`note_${mod.id}`, text);
  };

  return (
    <div className="min-h-screen" style={{ background: "#FAFAF7", fontFamily: "'Source Sans 3', sans-serif" }}>

      {/* ── Completion Celebration ── */}
      {showCompletion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="flex flex-col items-center gap-3 p-8 rounded-2xl shadow-2xl animate-fade-up"
            style={{ background: "#1A1A2E", border: "1px solid rgba(201,168,76,0.4)" }}>
            <Award className="w-12 h-12" style={{ color: "#C9A84C" }} />
            <p className="text-xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Module Complete!</p>
            <p className="text-sm" style={{ color: "rgba(201,168,76,0.8)" }}>
              {completedModules.size} of {modules.length} modules done
            </p>
          </div>
        </div>
      )}

      {/* ── Top Navigation ── */}
      <nav className="sticky top-0 z-40 border-b"
        style={{ background: "rgba(250,250,247,0.97)", backdropFilter: "blur(10px)", borderColor: "#E8E5DE" }}>
        <div className="flex items-center justify-between px-4 md:px-6 py-3 gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile sidebar toggle */}
            <button onClick={() => setSidebarOpen(!sidebarOpen)}
              className="flex-shrink-0 p-1.5 rounded-lg md:hidden"
              style={{ background: "rgba(201,168,76,0.1)" }}>
              <Menu className="w-4 h-4" style={{ color: "#C9A84C" }} />
            </button>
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
                {String(getModuleNumber(mod.id)).padStart(2, "0")} — {mod.title}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Notes toggle */}
            <button onClick={() => setNotesOpen(!notesOpen)}
              className="hidden sm:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-all"
              style={notesOpen
                ? { background: "rgba(201,168,76,0.15)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)" }
                : { background: "white", color: "#888", border: "1px solid #E8E5DE" }}>
              <StickyNote className="w-3.5 h-3.5" />
              Notes
            </button>
            {/* Overall progress */}
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-20 h-1.5 rounded-full overflow-hidden" style={{ background: "#E8E5DE" }}>
                <div className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%`, background: "#C9A84C" }} />
              </div>
              <span className="text-xs font-bold" style={{ color: "#C9A84C" }}>{progressPercent}%</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex" style={{ minHeight: "calc(100vh - 57px)" }}>

        {/* ── Sidebar: Module List ── */}
        {/* Desktop sidebar */}
        <aside className="hidden md:flex flex-col w-64 flex-shrink-0 border-r sticky top-[57px] self-start overflow-y-auto"
          style={{ borderColor: "#E8E5DE", background: "#FAFAF7", maxHeight: "calc(100vh - 57px)" }}>
          <div className="p-4 border-b" style={{ borderColor: "#E8E5DE" }}>
            <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "#AAA" }}>Course Modules</p>
          </div>
          <div className="flex-1 overflow-y-auto py-2">
            {modules.map((m) => {
              const isCurrent = m.slug === mod.slug;
              const isCompleted = isComplete(m.id);
              const accessible = canAccessModule(m.id);
              return (
                <button key={m.id}
                  onClick={() => accessible && navigate(`/course/${m.slug}`)}
                  disabled={!accessible}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all ${!accessible ? "opacity-40 cursor-not-allowed" : "hover:bg-amber-50"}`}
                  style={isCurrent ? { background: "rgba(201,168,76,0.08)", borderRight: "2px solid #C9A84C" } : {}}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                    style={isCompleted
                      ? { background: "rgba(201,168,76,0.15)" }
                      : isCurrent
                        ? { background: "#1A1A2E" }
                        : { background: "#F0EDE8" }}>
                    {isCompleted
                      ? <CheckCircle className="w-3.5 h-3.5" style={{ color: "#C9A84C" }} />
                      : !accessible
                        ? <Lock className="w-3 h-3" style={{ color: "#CCC" }} />
                        : <span className="text-xs font-bold" style={{ color: isCurrent ? "#C9A84C" : "#AAA" }}>
                            {String(getModuleNumber(m.id)).padStart(2, "0")}
                          </span>}
                  </div>
                  <span className="text-xs leading-tight flex-1 min-w-0 truncate"
                    style={{ color: isCurrent ? "#1A1A2E" : isCompleted ? "#666" : "#888", fontWeight: isCurrent ? 600 : 400 }}>
                    {m.title}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Mobile sidebar overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
            <aside className="absolute left-0 top-0 bottom-0 w-72 flex flex-col border-r overflow-y-auto"
              style={{ background: "#FAFAF7", borderColor: "#E8E5DE" }}>
              <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: "#E8E5DE" }}>
                <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "#AAA" }}>Course Modules</p>
                <button onClick={() => setSidebarOpen(false)}>
                  <X className="w-4 h-4" style={{ color: "#888" }} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto py-2">
                {modules.map((m) => {
                  const isCurrent = m.slug === mod.slug;
                  const isCompleted = isComplete(m.id);
                  const accessible = canAccessModule(m.id);
                  return (
                    <button key={m.id}
                      onClick={() => { if (accessible) { navigate(`/course/${m.slug}`); setSidebarOpen(false); } }}
                      disabled={!accessible}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left ${!accessible ? "opacity-40" : ""}`}
                      style={isCurrent ? { background: "rgba(201,168,76,0.08)", borderRight: "2px solid #C9A84C" } : {}}>
                      <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                        style={isCompleted ? { background: "rgba(201,168,76,0.15)" } : isCurrent ? { background: "#1A1A2E" } : { background: "#F0EDE8" }}>
                        {isCompleted
                          ? <CheckCircle className="w-3.5 h-3.5" style={{ color: "#C9A84C" }} />
                          : !accessible
                            ? <Lock className="w-3 h-3" style={{ color: "#CCC" }} />
                            : <span className="text-xs font-bold" style={{ color: isCurrent ? "#C9A84C" : "#AAA" }}>{String(getModuleNumber(m.id)).padStart(2, "0")}</span>}
                      </div>
                      <span className="text-sm leading-tight flex-1 min-w-0"
                        style={{ color: isCurrent ? "#1A1A2E" : "#888", fontWeight: isCurrent ? 600 : 400 }}>
                        {m.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {/* ── Main Content ── */}
        <main className="flex-1 min-w-0">
          <div className="max-w-3xl mx-auto px-4 md:px-8 py-10" ref={contentRef}>

            {/* ── Module Header ── */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-5xl font-black leading-none" style={{ fontFamily: "'Playfair Display', serif", color: "#E8E5DE" }}>
                  {String(getModuleNumber(mod.id)).padStart(2, "0")}
                </span>
                <div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[mod.tag]}`}>{mod.tag}</span>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="flex items-center gap-1 text-xs" style={{ color: "#AAA" }}>
                      <BookOpen className="w-3.5 h-3.5" />
                      {totalPages} pages
                    </span>
                    <span className="flex items-center gap-1 text-xs" style={{ color: "#AAA" }}>
                      <Clock className="w-3.5 h-3.5" />
                      ~{readTime} min read
                    </span>
                    {mod.videoUrl && (
                      <span className="flex items-center gap-1 text-xs" style={{ color: "#C9A84C" }}>
                        <PlayCircle className="w-3.5 h-3.5" />
                        Video included
                      </span>
                    )}
                    {done && (
                      <span className="flex items-center gap-1 text-xs" style={{ color: "#16a34a" }}>
                        <CheckCircle className="w-3.5 h-3.5" />
                        Completed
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
              <div className="mb-8 rounded-xl overflow-hidden shadow-sm" style={{ border: "1px solid rgba(201,168,76,0.2)", background: "#0D0D1A" }}>
                <div className="flex items-center gap-2 px-4 py-2.5" style={{ background: "rgba(201,168,76,0.07)", borderBottom: "1px solid rgba(201,168,76,0.12)" }}>
                  <div className="w-2 h-2 rounded-full" style={{ background: "#C9A84C" }} />
                  <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#C9A84C" }}>Module Video Lesson</span>
                </div>
                <video key={mod.videoUrl} controls preload="metadata" className="w-full block" style={{ maxHeight: "420px", background: "#000" }}>
                  <source src={mod.videoUrl} type="video/mp4" />
                </video>
              </div>
            )}

            {/* ── Page Navigation Dots ── */}
            <div className="flex items-center gap-2 mb-8 flex-wrap">
              {mod.pages.map((p, idx) => (
                <button key={idx} onClick={() => goToPage(idx)} title={p.title}
                  className="flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-all duration-200"
                  style={idx === currentPage
                    ? { background: "#1A1A2E", color: "#C9A84C", border: "1px solid #C9A84C" }
                    : isComplete(mod.id) || idx < currentPage
                      ? { background: "rgba(201,168,76,0.12)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)" }
                      : { background: "white", color: "#AAA", border: "1px solid #E8E5DE" }}>
                  {idx + 1}
                </button>
              ))}
              <span className="text-xs ml-1" style={{ color: "#AAA" }}>
                Page {currentPage + 1} of {totalPages}
              </span>
            </div>

            {/* ── Page Content ── */}
            <div className="mb-8 p-7 rounded-xl bg-white shadow-sm" style={{ border: "1px solid #E8E5DE", minHeight: "300px" }}>
              <h2 className="text-xl font-bold mb-5" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A2E" }}>
                {page.title}
              </h2>
              {page.body.split("\n\n").map((paragraph, i) => (
                <p key={i} className="mb-5 leading-relaxed text-base" style={{ color: "#333", lineHeight: "1.9" }}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* ── Notes Panel (inline) ── */}
            {notesOpen && (
              <div className="mb-8 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(201,168,76,0.25)" }}>
                <div className="flex items-center gap-2 px-4 py-2.5" style={{ background: "rgba(201,168,76,0.07)", borderBottom: "1px solid rgba(201,168,76,0.12)" }}>
                  <StickyNote className="w-3.5 h-3.5" style={{ color: "#C9A84C" }} />
                  <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#C9A84C" }}>My Notes — {mod.title}</span>
                  <span className="ml-auto text-xs" style={{ color: "#AAA" }}>Auto-saved</span>
                </div>
                <textarea
                  value={noteText}
                  onChange={(e) => saveNote(e.target.value)}
                  placeholder="Write your notes here... They're saved automatically to your browser."
                  className="w-full p-4 text-sm leading-relaxed resize-none outline-none bg-white"
                  style={{ minHeight: "160px", color: "#333", fontFamily: "'Source Sans 3', sans-serif" }}
                />
              </div>
            )}

            {/* ── Page Prev / Next ── */}
            <div className="flex items-center justify-between mb-10 gap-4">
              <button onClick={() => goToPage(currentPage - 1)} disabled={isFirstPage}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 disabled:opacity-30"
                style={{ border: "1px solid #E8E5DE", background: "white", color: "#1A1A2E" }}>
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              {isLastPage ? (
                <button onClick={handleMarkComplete}
                  className="flex items-center gap-2.5 px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200"
                  style={done
                    ? { background: "rgba(201,168,76,0.1)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.4)" }
                    : { background: "#1A1A2E", color: "white", border: "1px solid transparent" }}>
                  {done
                    ? <><CheckCircle className="w-4 h-4" style={{ color: "#C9A84C" }} /> Completed</>
                    : <><Circle className="w-4 h-4" /> Mark Complete</>}
                </button>
              ) : (
                <button onClick={() => goToPage(currentPage + 1)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200"
                  style={{ background: "#1A1A2E", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.3)" }}>
                  Next Page
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* ── Key Takeaways (last page) ── */}
            {isLastPage && (
              <div className="mb-10 p-6 rounded-xl" style={{ background: "#1A1A2E", border: "1px solid rgba(201,168,76,0.18)" }}>
                <h3 className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: "#C9A84C" }}>
                  Key Takeaways
                </h3>
                <ul className="space-y-3">
                  {mod.keyPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.25)" }}>
                        <span className="text-xs font-bold" style={{ color: "#C9A84C" }}>{i + 1}</span>
                      </div>
                      <span className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.78)" }}>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* ── Chart Analysis Slides (last page) ── */}
            {isLastPage && mod.chartSlides && mod.chartSlides.length > 0 && (
              <ChartSlideViewer slides={mod.chartSlides} />
            )}

            {/* ── Module Quiz (last page) ── */}
            {isLastPage && quiz && (
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-0.5" style={{ background: "#C9A84C" }} />
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: "#C9A84C" }}>Knowledge Check</span>
                  <div className="flex-1 h-0.5" style={{ background: "#E8E5DE" }} />
                </div>
                <ModuleQuiz
                  quiz={quiz}
                  moduleName={mod.title}
                  onComplete={() => { if (!done) toggleComplete(mod.id); }}
                />
              </div>
            )}

            {/* ── Module Prev / Next Navigation ── */}
            <div className="grid grid-cols-2 gap-4 pt-8 border-t" style={{ borderColor: "#E8E5DE" }}>
              {prevModule ? (
                <button onClick={() => navigate(`/course/${prevModule.slug}`)}
                  className="flex items-center gap-3 p-4 rounded-xl text-left transition-all hover:shadow-sm"
                  style={{ border: "1px solid #E8E5DE", background: "white" }}>
                  <ChevronLeft className="w-5 h-5 flex-shrink-0" style={{ color: "#C9A84C" }} />
                  <div className="min-w-0">
                    <p className="text-xs mb-0.5" style={{ color: "#AAA" }}>Previous</p>
                    <p className="text-sm font-semibold truncate" style={{ color: "#1A1A2E" }}>{prevModule.title}</p>
                  </div>
                </button>
              ) : <div />}

              {nextModule ? (
                <button onClick={() => navigate(`/course/${nextModule.slug}`)}
                  className="flex items-center justify-end gap-3 p-4 rounded-xl text-right transition-all hover:shadow-sm"
                  style={{ border: "1px solid #E8E5DE", background: "white" }}>
                  <div className="min-w-0">
                    <p className="text-xs mb-0.5" style={{ color: "#AAA" }}>Next</p>
                    <p className="text-sm font-semibold truncate" style={{ color: "#1A1A2E" }}>{nextModule.title}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 flex-shrink-0" style={{ color: "#C9A84C" }} />
                </button>
              ) : <div />}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
