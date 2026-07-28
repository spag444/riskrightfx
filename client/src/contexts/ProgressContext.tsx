// ============================================================
// PROGRESS CONTEXT — RiskRight FX CFD Trading Course
// Persists module completion state and last-read page in localStorage
// Course access is backed by Stripe payment (via tRPC) with localStorage cache
// ============================================================

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { modules } from "@/lib/courseData";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/hooks/useAuth";

// Module 01 is always free to preview
export const FREE_PREVIEW_MODULE_ID = 1;

interface ProgressContextType {
  completedModules: Set<number>;
  toggleComplete: (moduleId: number) => void;
  isComplete: (moduleId: number) => boolean;
  progressPercent: number;
  hasAccess: boolean;
  accessLoading: boolean;
  grantAccess: () => void;
  revokeAccess: () => void;
  canAccessModule: (moduleId: number) => boolean;
  // Page resume
  getLastPage: (moduleId: number) => number;
  setLastPage: (moduleId: number, page: number) => void;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  // ── Module completion ──
  const [completedModules, setCompletedModules] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem("rrf_completed_modules");
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  });

  // ── Last-read page per module: { [moduleId]: pageIndex } ──
  const [lastPages, setLastPages] = useState<Record<number, number>>(() => {
    try {
      const stored = localStorage.getItem("rrf_last_pages");
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  // ── Course access — backed by Stripe via tRPC, cached in localStorage ──
  const [hasAccess, setHasAccess] = useState<boolean>(() => {
    try {
      return localStorage.getItem("rrf_has_access") === "true";
    } catch {
      return false;
    }
  });

  // Query the server to verify access (runs when user is logged in)
  const { isSignedIn } = useAuth();
  const { data: accessData, isLoading: accessLoading } = trpc.course.myAccess.useQuery(
    undefined,
    {
      // Protected procedure — pointless (and noisy) to call while signed out.
      enabled: isSignedIn,
      retry: false,
      // Don't block the UI — use cached value while loading
      staleTime: 1000 * 60 * 5, // 5 minutes
    }
  );

  // Sync server access state to local state
  useEffect(() => {
    if (accessData !== undefined) {
      if (accessData.hasAccess) {
        setHasAccess(true);
        localStorage.setItem("rrf_has_access", "true");
      }
      // Note: we don't revoke on false to avoid disrupting users mid-session
    }
  }, [accessData]);

  // Persist completed modules
  useEffect(() => {
    localStorage.setItem(
      "rrf_completed_modules",
      JSON.stringify(Array.from(completedModules))
    );
  }, [completedModules]);

  // Persist last pages
  useEffect(() => {
    localStorage.setItem("rrf_last_pages", JSON.stringify(lastPages));
  }, [lastPages]);

  const toggleComplete = (moduleId: number) => {
    setCompletedModules((prev) => {
      const next = new Set(prev);
      if (next.has(moduleId)) {
        next.delete(moduleId);
      } else {
        next.add(moduleId);
      }
      return next;
    });
  };

  const isComplete = (moduleId: number) => completedModules.has(moduleId);

  // Module 01 is always accessible as a free preview; all others require payment
  const canAccessModule = (moduleId: number) =>
    moduleId === FREE_PREVIEW_MODULE_ID || hasAccess;

  const progressPercent = Math.round(
    (completedModules.size / modules.length) * 100
  );

  const grantAccess = () => {
    setHasAccess(true);
    localStorage.setItem("rrf_has_access", "true");
  };

  const revokeAccess = () => {
    setHasAccess(false);
    localStorage.removeItem("rrf_has_access");
  };

  const getLastPage = (moduleId: number): number => {
    return lastPages[moduleId] ?? 0;
  };

  const setLastPage = (moduleId: number, page: number) => {
    setLastPages((prev) => ({ ...prev, [moduleId]: page }));
  };

  return (
    <ProgressContext.Provider
      value={{
        completedModules,
        toggleComplete,
        isComplete,
        progressPercent,
        hasAccess,
        accessLoading,
        grantAccess,
        revokeAccess,
        canAccessModule,
        getLastPage,
        setLastPage,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
