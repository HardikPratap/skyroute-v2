import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";

const COOKIE = "ts_admin";
const ALG = "HS256";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function secret(): Uint8Array {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) {
    throw new Error("AUTH_SECRET must be set and at least 32 characters");
  }
  return new TextEncoder().encode(s);
}

/** Constant-ish credential check against the single env admin. */
export async function verifyCredentials(
  email: string,
  password: string
): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL;
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (!adminEmail || !hash) return false;

  const emailMatch =
    email.trim().toLowerCase() === adminEmail.trim().toLowerCase();
  // Always run bcrypt to avoid leaking which field was wrong via timing.
  const passwordMatch = await bcrypt.compare(password, hash);
  return emailMatch && passwordMatch;
}

/** Set the admin session cookie. Call ONLY from a route handler / server action. */
export async function createSession(): Promise<void> {
  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: ALG })
    .setSubject("admin")
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());

  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export type AdminSession = { sub: string; role: string };

/** Read + verify the session. Returns null when absent/invalid. Safe anywhere. */
export async function getSession(): Promise<AdminSession | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), {
      algorithms: [ALG],
    });
    return { sub: String(payload.sub), role: String(payload.role ?? "") };
  } catch {
    return null;
  }
}

/** Page/Server-Component guard: redirects to login when not authenticated. */
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getSession();
  if (!session || session.role !== "admin") redirect("/admin/login");
  return session;
}
