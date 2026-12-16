import { sessionCookie, verifyPassword, logAdminAction, tooManyFailures } from "../_lib/auth.js";

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env.ADMIN_PASSWORD) {
    return new Response("ADMIN_PASSWORD is not configured", { status: 500 });
  }
  if (await tooManyFailures(context)) {
    return new Response("Too many failed attempts. Try again in 15 minutes.", { status: 429 });
  }
  const { password } = await request.json().catch(() => ({}));
  const ok = await verifyPassword(password, env);
  if (!ok) {
    await logAdminAction(context, "login_fail");
    return new Response("Invalid password", { status: 401 });
  }
  await logAdminAction(context, "login_success");
  return new Response(JSON.stringify({ ok: true }), {
    headers: { "Content-Type": "application/json", "Set-Cookie": await sessionCookie(env) },
  });
}
