import { clerkMiddleware, getAuth, clerkClient } from "@clerk/express";
import type { Express, Request } from "express";
import type { User } from "../../drizzle/schema";
import * as db from "../db";

/**
 * Mounts Clerk session handling. Replaces the previous Manus OAuth callback
 * route — Clerk owns the sign-in flow and sets its own session cookie, so no
 * /api/oauth/callback endpoint is needed.
 */
export function registerAuth(app: Express) {
  app.use(clerkMiddleware());
}

/**
 * Resolves the Clerk session on a request to a local user row.
 *
 * The `users.openId` column now stores the Clerk user id (`user_...`). It is a
 * varchar(64) unique column, which fits Clerk ids without a schema change.
 *
 * Users are provisioned lazily on first authenticated request rather than via
 * a webhook, so there is no additional endpoint to secure or keep in sync.
 */
export async function getUserFromRequest(req: Request): Promise<User | null> {
  const { userId } = getAuth(req);
  if (!userId) return null;

  const existing = await db.getUserByOpenId(userId);
  if (existing) return existing;

  const clerkUser = await clerkClient.users.getUser(userId);
  const primaryEmail = clerkUser.emailAddresses.find(
    (e) => e.id === clerkUser.primaryEmailAddressId
  )?.emailAddress;

  await db.upsertUser({
    openId: userId,
    name:
      [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") || null,
    email: primaryEmail ?? null,
    loginMethod: clerkUser.externalAccounts[0]?.provider ?? "clerk",
    lastSignedIn: new Date(),
  });

  return (await db.getUserByOpenId(userId)) ?? null;
}
