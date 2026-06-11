import { cookies } from "next/headers";
import { createSessionUser, getSessionUser, uid } from "./store";
import type { User } from "./types";

const SESSION_COOKIE = "tastebud_session";

/** Read-only lookup, safe in server components. */
export async function currentUser(): Promise<User | null> {
  const jar = await cookies();
  const sessionId = jar.get(SESSION_COOKIE)?.value;
  if (!sessionId) return null;
  return getSessionUser(sessionId) ?? null;
}

/**
 * Get-or-create the demo identity. Sets a cookie, so it may only be called
 * from server actions / route handlers.
 */
export async function ensureUser(): Promise<User> {
  const jar = await cookies();
  let sessionId = jar.get(SESSION_COOKIE)?.value;
  if (!sessionId) {
    sessionId = uid("guest");
    jar.set(SESSION_COOKIE, sessionId, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  return getSessionUser(sessionId) ?? createSessionUser(sessionId);
}
