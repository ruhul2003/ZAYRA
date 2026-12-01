import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth.js";
import { isDbConnected } from "../config/db.js";

/**
 * Attaches req.user and req.session if a valid Better Auth session exists.
 * Continues cleanly for unauthenticated guests.
 */
export async function optionalAuth(req, res, next) {
  if (!isDbConnected()) {
    req.user = null;
    req.session = null;
    return next();
  }

  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });
    req.user = session?.user ?? null;
    req.session = session?.session ?? null;
  } catch {
    req.user = null;
    req.session = null;
  }
  return next();
}

/**
 * Requires an active Better Auth session.
 */
export async function requireAuth(req, res, next) {
  if (!isDbConnected()) {
    return res.status(503).json({
      error: "Database not connected. Configure MONGODB_URI in server/.env to use account features.",
    });
  }

  try {
    const session = await auth.api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session?.user) {
      return res.status(401).json({ error: "Authentication required. Please sign in." });
    }

    req.user = session.user;
    req.session = session.session;
    return next();
  } catch (error) {
    console.error("[ZAYRA Auth Middleware]", error);
    return res.status(401).json({ error: "Invalid or expired session." });
  }
}

/**
 * Requires an authenticated user with admin role.
 */
export function requireAdmin(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: "Authentication required." });
  }
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Admin privileges required." });
  }
  return next();
}
