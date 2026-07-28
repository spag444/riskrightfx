// ============================================================
// APP ROUTES — RiskRight FX CFD Trading Course
// Design: "Obsidian Gold" — premium finance academy
// Routes: / (landing) | /sign-in | /sign-up | /course (dashboard) | /course/:slug (reader)
// ============================================================

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ProgressProvider } from "./contexts/ProgressContext";
import Landing from "./pages/Landing";
import CourseDashboard from "./pages/CourseDashboard";
import ModuleReader from "./pages/ModuleReader";
import NotFound from "./pages/NotFound";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import OwnerStripeBanner from "./components/OwnerStripeBanner";
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/sign-in" component={SignInPage} />
      <Route path="/sign-up" component={SignUpPage} />
      <Route path="/course" component={CourseDashboard} />
      <Route path="/course/:slug" component={ModuleReader} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <ProgressProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
            <OwnerStripeBanner />
          </TooltipProvider>
        </ProgressProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
