import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import fs from 'fs';
import path from 'path';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const password = String(body.password || '');

    let adminPassword = process.env.ADMIN_PASSWORD || 'adminpass';
    try {
      const authPath = path.join(process.cwd(), 'lib/admin-auth.json');
      if (fs.existsSync(authPath)) {
        const authData = JSON.parse(fs.readFileSync(authPath, 'utf8'));
        if (authData.password) adminPassword = authData.password;
      }
    } catch (e) {
      console.error('Error reading auth file:', e);
    }

    if (password === adminPassword) {
      const res = NextResponse.json({ ok: true });

      const cookieStore = await cookies();
      res.cookies.set({
        name: 'admin',
        value: '1',
        httpOnly: true,
        path: '/',
      });

      return res;
    }

    return NextResponse.json({ ok: false }, { status: 401 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: String(err) },
      { status: 500 }
    );
  }
}

export async function GET() {
  const cookieStore = await cookies();
  const isAdmin = cookieStore.get('admin')?.value === '1';

  return NextResponse.json({ ok: isAdmin });
}
