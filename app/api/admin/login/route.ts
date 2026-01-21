import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();

    let adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    try {
      const authPath = path.join(process.cwd(), 'lib/admin-auth.json');
      if (fs.existsSync(authPath)) {
        const authData = JSON.parse(fs.readFileSync(authPath, 'utf8'));
        if (authData.password) adminPassword = authData.password;
      }
    } catch (e) { }

    if (password === adminPassword) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
