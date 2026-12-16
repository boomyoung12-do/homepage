// Shared admin-session verification for every protected API route.
// The session cookie is `<timestamp>.<hmac-signature>`. The signing key is
// ADMIN_PASSWORD plus the current password hash in D1, so changing the
// password from the admin console invalidates every cookie issued before it
// (a leaked old password can't be used to forge a session).
//
// The actual login password lives in D1 (admin_auth table, salted PBKDF2
// hash) so it can be changed from the admin console. Until it's changed for
// the first time, login falls back to comparing against ADMIN_PASSWORD.
// Tables are created by ensureSchema in functions/_middleware.js.

export const SESSION_MAX_AGE_MS = 4 * 60 * 60 * 1000; // 4 hours
export const MIN_PASSWORD_LENGTH = 10;
const MAX_FAILS = 10; // per IP within FAIL_WINDOW
const FAIL_WINDOW = "-15 minutes";

async function sessionKey(env) {
  if (!env.ADMIN_PASSWORD) return "";
  const row = env.DB ? await env.DB.prepare("SELECT hash FROM admin_auth WHERE id = 'default'").first() : null;
  return env.ADMIN_PASSWORD + ":" + (row?.hash || "");
}

export async function isAuthed(request, env) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.match(/(?:^|;\s*)admin_session=([^;]+)/);
  if (!match) return false;
  const [payload, sig] = match[1].split(".");
  if (!payload || !sig) return false;
  const age = Date.now() - Number(payload);
  if (!Number.isFinite(age) || age < 0 || age > SESSION_MAX_AGE_MS) return false;
  const key = await sessionKey(env);
  return !!key && timingSafeEqual(await sign(payload, key), sig);
}

// Set-Cookie value for a fresh session, signed with the current key.
export async function sessionCookie(env) {
  const payload = String(Date.now());
  const token = `${payload}.${await sign(payload, await sessionKey(env))}`;
  return `admin_session=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${Math.floor(SESSION_MAX_AGE_MS / 1000)}`;
}

async function sign(payload, secret) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuf = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return btoa(String.fromCharCode(...new Uint8Array(sigBuf))).replace(/[+/=]/g, "");
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function hashPassword(password, saltB64) {
  const salt = saltB64
    ? Uint8Array.from(atob(saltB64), (c) => c.charCodeAt(0))
    : crypto.getRandomValues(new Uint8Array(16));
  const keyMaterial = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, keyMaterial, 256);
  const hash = btoa(String.fromCharCode(...new Uint8Array(bits)));
  const usedSalt = saltB64 || btoa(String.fromCharCode(...salt));
  return { hash, salt: usedSalt };
}

export async function verifyPassword(candidate, env) {
  const pw = String(candidate ?? "");
  const row = await env.DB.prepare("SELECT salt, hash FROM admin_auth WHERE id = 'default'").first();
  if (!row) return !!env.ADMIN_PASSWORD && timingSafeEqual(pw, env.ADMIN_PASSWORD); // bootstrap: haven't changed it yet
  const { hash } = await hashPassword(pw, row.salt);
  return timingSafeEqual(hash, row.hash);
}

export async function setPassword(newPassword, env) {
  const { hash, salt } = await hashPassword(newPassword);
  await env.DB.prepare(
    `INSERT INTO admin_auth (id, salt, hash, updated_at) VALUES ('default', ?, ?, datetime('now'))
     ON CONFLICT(id) DO UPDATE SET salt = excluded.salt, hash = excluded.hash, updated_at = excluded.updated_at`
  ).bind(salt, hash).run();
}

const clientIp = (request) => request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "unknown";

// Brute-force guard: too many failed logins from this IP in the last 15 minutes.
export async function tooManyFailures({ request, env }) {
  const row = await env.DB.prepare(
    `SELECT COUNT(*) AS n FROM admin_audit_log WHERE ip = ? AND action = 'login_fail' AND created_at > datetime('now', '${FAIL_WINDOW}')`
  ).bind(clientIp(request)).first();
  return Number(row?.n) >= MAX_FAILS;
}

// Records who (IP) did what security-relevant action and when. Best-effort —
// a logging failure must never block the actual admin action.
export async function logAdminAction(context, action) {
  try {
    const { request, env } = context;
    await env.DB.prepare(
      "INSERT INTO admin_audit_log (created_at, ip, action) VALUES (datetime('now'), ?, ?)"
    ).bind(clientIp(request), action).run();
    await env.DB.prepare(
      "DELETE FROM admin_audit_log WHERE id NOT IN (SELECT id FROM admin_audit_log ORDER BY id DESC LIMIT 500)"
    ).run();
  } catch {
    // ignore
  }
}
