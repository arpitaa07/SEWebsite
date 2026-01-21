import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import fs from 'fs';
import path from 'path';

const AUTH_FILE = path.join(process.cwd(), 'lib/admin-auth.json');

function getStoredAuth() {
    try {
        if (fs.existsSync(AUTH_FILE)) {
            return JSON.parse(fs.readFileSync(AUTH_FILE, 'utf8'));
        }
    } catch (err) {
        console.error('Error reading auth file:', err);
    }
    return { password: process.env.ADMIN_PASSWORD || 'adminpass' };
}

export async function POST(req: Request) {
    try {
        const cookieStore = await cookies();
        const isAdmin = cookieStore.get('admin')?.value === '1';

        if (!isAdmin) {
            return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
        }

        const { currentPassword, newPassword } = await req.json();
        const storedAuth = getStoredAuth();

        if (currentPassword !== storedAuth.password) {
            return NextResponse.json({ ok: false, error: 'Current password incorrect' }, { status: 403 });
        }

        if (!newPassword || newPassword.length < 6) {
            return NextResponse.json({ ok: false, error: 'New password must be at least 6 characters' }, { status: 400 });
        }

        const newAuth = { password: newPassword };
        fs.writeFileSync(AUTH_FILE, JSON.stringify(newAuth, null, 2));

        return NextResponse.json({ ok: true });
    } catch (err) {
        return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
    }
}
