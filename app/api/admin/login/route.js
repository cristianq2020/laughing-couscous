import { createAdminToken, isValidPassword, setAdminCookie } from '../../../lib/adminAuth';

export async function POST(request) {
  const { password } = await request.json().catch(() => ({}));
  if (!isValidPassword(password)) {
    return Response.json({ ok: false, error: 'Contraseña incorrecta' }, { status: 401 });
  }

  await setAdminCookie(createAdminToken());
  return Response.json({ ok: true });
}
