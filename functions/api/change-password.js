import { isAuthed, verifyPassword, setPassword, logAdminAction, sessionCookie, MIN_PASSWORD_LENGTH } from "../_lib/auth.js";

// POST /api/change-password — change the admin password (admin only, current password required).
export async function onRequestPost(context) {
  const { request, env } = context;
  if (!(await isAuthed(request, env))) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { currentPassword, newPassword } = await request.json().catch(() => ({}));
  if (!currentPassword || !newPassword || String(newPassword).length < MIN_PASSWORD_LENGTH) {
    return Response.json({ error: `입력값을 확인해주세요 (새 비밀번호는 ${MIN_PASSWORD_LENGTH}자 이상)` }, { status: 400 });
  }

  const ok = await verifyPassword(currentPassword, env);
  if (!ok) {
    return Response.json({ error: "현재 비밀번호가 일치하지 않습니다." }, { status: 401 });
  }

  await setPassword(String(newPassword), env);
  await logAdminAction(context, "password_change");

  // 서명 키가 새 비밀번호로 바뀌어 기존 쿠키는 모두 무효가 되므로, 바꾼 사람에게만 새 쿠키를 준다
  return Response.json({ ok: true }, { headers: { "Set-Cookie": await sessionCookie(env) } });
}
