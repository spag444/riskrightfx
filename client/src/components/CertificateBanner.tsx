// ============================================================
// CERTIFICATE BANNER — shown on CourseDashboard when all modules are complete
// ============================================================

import { useState } from "react";
import { Award, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function CertificateBanner() {
  const [generating, setGenerating] = useState(false);

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/certificate", { credentials: "include" });
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({ error: null }));
        throw new Error(error ?? "Could not generate certificate. Please try again.");
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const filename =
        res.headers.get("Content-Disposition")?.match(/filename="(.+)"/)?.[1] ??
        "CFD_Certificate.pdf";

      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success("Your certificate is downloading!");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not generate certificate."
      );
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div
      className="mb-10 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-5"
      style={{
        background: "linear-gradient(135deg, #1A1A2E 0%, #0D1117 100%)",
        border: "1px solid rgba(201,168,76,0.4)",
        boxShadow: "0 4px 32px rgba(201,168,76,0.08)",
      }}
    >
      {/* Icon + text */}
      <div className="flex items-center gap-5">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0"
          style={{ background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)" }}
        >
          <Award className="w-7 h-7" style={{ color: "#C9A84C" }} />
        </div>
        <div>
          <p
            className="text-xs uppercase tracking-widest mb-1"
            style={{ color: "rgba(201,168,76,0.7)" }}
          >
            Course Complete
          </p>
          <h3
            className="font-bold text-white text-lg leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Congratulations — You Did It!
          </h3>
          <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.5)" }}>
            You've completed all 27 modules of the CFD Trading Mastery Course.
            Download your official certificate below.
          </p>
        </div>
      </div>

      {/* Download button */}
      <button
        onClick={handleDownload}
        disabled={generating}
        className="flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-sm uppercase tracking-widest flex-shrink-0 disabled:opacity-70 transition-opacity"
        style={{ background: "#C9A84C", color: "#0D1117" }}
      >
        {generating ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Download className="w-4 h-4" />
        )}
        {generating ? "Generating…" : "Download Certificate"}
      </button>
    </div>
  );
}
