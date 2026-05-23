import { NextResponse } from 'next/server';
import { getPool, ensureTable } from '../../../lib/db';

export async function GET() {
  try {
    await ensureTable();
    const db = getPool();
    const [rows] = await db.execute(
      'SELECT data FROM cwa_settings WHERE id = ?',
      ['global_state']
    );
    if (rows.length === 0) return NextResponse.json({ data: null });
    return NextResponse.json({ data: JSON.parse(rows[0].data) });
  } catch (err) {
    console.error('DB GET error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await ensureTable();
    const { data } = await req.json();
    const db = getPool();
    await db.execute(
      `INSERT INTO cwa_settings (id, data, updated_at)
       VALUES (?, ?, NOW())
       ON DUPLICATE KEY UPDATE data = VALUES(data), updated_at = NOW()`,
      ['global_state', JSON.stringify(data)]
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('DB POST error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
