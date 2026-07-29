import { useAuth as useClerkAuth, useUser, useClerk } from "@clerk/clerk-react";

export type AuthState = {
  user: { id: string; name: string; email: string | null } | null;
  isLoading: boolean;
  /** Alias kept for components written against the previous hook. */
  loading: boolean;
  isSignedIn: boolean;
  /** Aliases kept for components written against the previous hook. */
  isAuthenticated: boolean;
  error: Error | null;
  login: () => void;
  logout: () => void;
};

/**
 * Thin wrapper over Clerk so components keep the same shape they used with
 * the previous Manus auth hook: { user, isLoading, login, logout }.
 */
export function useAuth(): AuthState {
  const { isLoaded, isSignedIn } = useClerkAuth();
  const { user } = useUser();
  const clerk = useClerk();

  return {
    user: user
      ? {
          id: user.id,
          name: user.fullName ?? user.username ?? "",
          email: user.primaryEmailAddress?.emailAddress ?? null,
        }
      : null,
    isLoading: !isLoaded,
    loading: !isLoaded,
    isSignedIn: Boolean(isSignedIn),
    isAuthenticated: Boolean(isSignedIn),
    error: null,
    login: () => clerk.redirectToSignIn(),
    logout: () => void clerk.signOut(),
  };
}
