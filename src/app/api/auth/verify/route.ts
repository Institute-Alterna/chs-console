import { NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyCode } from '@/lib/workos';
import { createSession } from '@/lib/session';

const schema = z.object({
  email: z.string().email(),
  code: z.string().min(6),
});

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Enter the 6-digit code.' }, { status: 400 });
  }

  try {
    const user = await verifyCode(parsed.data.email, parsed.data.code);
    const token = await createSession({ id: user.id, email: user.email });

    const res = NextResponse.json({ ok: true });
    res.cookies.set('chs_session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'That code is wrong or expired.' }, { status: 401 });
  }
}
