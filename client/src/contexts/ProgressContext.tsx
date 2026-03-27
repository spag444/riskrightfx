// ============================================================
// PROGRESS CONTEXT — RiskRight FX CFD Trading Course
// Persists module completion state in localStorage
// ============================================================

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { modules } from "@/lib/courseData";

interface ProgressContextType {
  completedModules: Set<number>;
  toggleComplete: (moduleId: number) => void;
  isComplete: (moduleId: number) => boolean;
  progressPercent: number;
  hasAccess: boolean;
  grantAccess: () => void;
  revokeAccess: () => void;
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completedModules, setCompletedModules] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem("rrf_completed_modules");
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [hasAccess, setHasAccess] = useState<boolean>(() => {
    try {
      return localStorage.getItem("rrf_has_access") === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    localStorage.setItem(
      "rrf_completed_modules",
      JSON.stringify(Array.from(completedModules))
    );
  }, [completedModules]);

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

  return (
    <ProgressContext.Provider
      value={{
        completedModules,
        toggleComplete,
        isComplete,
        progressPercent,
        hasAccess,
        grantAccess,
        revokeAccess,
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
