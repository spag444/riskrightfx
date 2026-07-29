export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

/**
 * Clerk owns the sign-in flow, so there is no hand-built OAuth URL to
 * construct. Use Clerk's <SignInButton> / useClerk().redirectToSignIn()
 * instead of calling this.
 */
export const SIGN_IN_PATH = "/sign-in";
