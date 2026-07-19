import { NextResponse } from 'next/server';
import { z } from 'zod';
import { sendCode } from '@/lib/workos';

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Enter a valid email.' }, { status: 400 });
  }

  try {
    await sendCode(parsed.data.email);
  } catch (err) {
    console.error('sendCode failed', err);
  }

  return NextResponse.json({ ok: true });
}
