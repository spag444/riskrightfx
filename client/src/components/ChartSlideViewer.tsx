import { useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn, X, BarChart2, PlayCircle } from "lucide-react";
import type { ChartSlide } from "@/lib/courseData";

interface ChartSlideViewerProps {
  slides: ChartSlide[];
}

export default function ChartSlideViewer({ slides }: ChartSlideViewerProps) {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  if (!slides || slides.length === 0) return null;

  const slide = slides[current];

  // Reset video state when switching slides
  const handleSlideChange = (idx: number) => {
    setCurrent(idx);
    setShowVideo(false);
  };

  return (
    <>
      {/* Section Header */}
      <div className="mt-10 mb-4 flex items-center gap-2">
        <BarChart2 className="w-5 h-5 text-[var(--gold)]" />
        <h3 className="font-serif text-lg font-semibold text-[var(--obsidian)]">
          Chart Analysis Slides
        </h3>
        <span className="text-xs text-[var(--slate)] ml-auto">
          {current + 1} / {slides.length}
        </span>
      </div>

      {/* Slide Card */}
      <div className="rounded-xl overflow-hidden border border-[var(--gold)]/30 shadow-lg bg-[#0d0d0d] mb-6">

        {/* Toggle: Slide / Video */}
        {slide.videoUrl && (
          <div className="flex border-b border-white/10">
            <button
              onClick={() => setShowVideo(false)}
              className={`flex-1 py-2.5 text-xs font-medium transition-colors ${
                !showVideo
                  ? "bg-[var(--gold)] text-black"
                  : "text-white/60 hover:text-white/90 bg-transparent"
              }`}
            >
              📊 Chart Slide
            </button>
            <button
              onClick={() => setShowVideo(true)}
              className={`flex-1 py-2.5 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                showVideo
                  ? "bg-[var(--gold)] text-black"
                  : "text-white/60 hover:text-white/90 bg-transparent"
              }`}
            >
              <PlayCircle className="w-3.5 h-3.5" />
              Video Explainer
            </button>
          </div>
        )}

        {/* Image View */}
        {!showVideo && (
          <>
            <div
              className="relative cursor-zoom-in group"
              onClick={() => setLightbox(true)}
            >
              <img
                src={slide.url}
                alt={slide.caption}
                className="w-full object-contain max-h-[420px]"
                loading="lazy"
              />
              {/* Zoom hint */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                <div className="bg-black/70 text-white text-sm px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <ZoomIn className="w-4 h-4" />
                  Click to expand
                </div>
              </div>
            </div>
          </>
        )}

        {/* Video View */}
        {showVideo && slide.videoUrl && (
          <div className="bg-black">
            <video
              key={slide.videoUrl}
              controls
              autoPlay
              className="w-full max-h-[420px] object-contain"
              style={{ background: "#000" }}
            >
              <source src={slide.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )}

        {/* Caption */}
        <div className="px-4 py-3 bg-[#111] border-t border-white/5">
          <p className="text-sm text-[#ccc] leading-relaxed">{slide.caption}</p>
          {slide.videoUrl && !showVideo && (
            <button
              onClick={() => setShowVideo(true)}
              className="mt-2 flex items-center gap-1.5 text-xs text-[var(--gold)] hover:opacity-80 transition-opacity"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              Watch video explainer for this slide
            </button>
          )}
        </div>

        {/* Navigation */}
        {slides.length > 1 && (
          <div className="flex items-center justify-between px-4 py-2 bg-[#0a0a0a] border-t border-white/5">
            <button
              onClick={() => handleSlideChange(Math.max(0, current - 1))}
              disabled={current === 0}
              className="flex items-center gap-1 text-xs text-[var(--gold)] disabled:opacity-30 hover:opacity-80 transition-opacity"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleSlideChange(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current
                      ? "bg-[var(--gold)] scale-125"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => handleSlideChange(Math.min(slides.length - 1, current + 1))}
              disabled={current === slides.length - 1}
              className="flex items-center gap-1 text-xs text-[var(--gold)] disabled:opacity-30 hover:opacity-80 transition-opacity"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && !showVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(false)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightbox(false)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={slide.url}
            alt={slide.caption}
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/80 text-white text-sm px-4 py-2 rounded-full max-w-lg text-center">
            {slide.caption}
          </div>
        </div>
      )}
    </>
  );
}
