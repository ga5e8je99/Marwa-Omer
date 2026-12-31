import { NextRequest, NextResponse } from 'next/server';
import { put, list } from '@vercel/blob';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export interface RsvpItem {
  id: string;
  name: string;
  attending: 'yes' | 'no';
  guests: number;
  message: string;
  submittedAt: string;
}

const PREFIX = 'rsvps/';

/**
 * RSVP replies are stored as one private JSON blob per reply in the
 * `omar-rahma-rsvp` Blob store (BLOB_READ_WRITE_TOKEN is injected by Vercel).
 * The couple reads them from the separate inbox site.
 */
export async function POST(req: NextRequest) {
  let body: unknown = null;
  try {
    body = await req.json();
  } catch {
    body = null;
  }

  const payload = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;

  const name = String(payload.name ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .slice(0, 120);
  if (name.length < 2) {
    return NextResponse.json({ success: false, error: 'name_required' }, { status: 400 });
  }

  const attending: 'yes' | 'no' = payload.attending === 'no' ? 'no' : 'yes';
  const rawGuests = parseInt(String(payload.guests ?? '1'), 10);
  const guests = Number.isFinite(rawGuests) ? Math.min(Math.max(rawGuests, 1), 20) : 1;
  const message = String(payload.message ?? '')
    .trim()
    .slice(0, 1000);
  const submittedAt = new Date().toISOString();
  const id = `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const entry: RsvpItem = { id, name, attending, guests, message, submittedAt };

  try {
    await put(
      `${PREFIX}${submittedAt.replace(/[:.]/g, '-')}-${id}.json`,
      JSON.stringify(entry),
      {
        access: 'private',
        contentType: 'application/json',
        addRandomSuffix: false,
        allowOverwrite: false,
      }
    );
  } catch (err) {
    console.error('[api/rsvp] could not store reply:', err);
    return NextResponse.json({ success: false, error: 'store_unavailable' }, { status: 503 });
  }

  return NextResponse.json({ success: true, id });
}

/** Count only: replies themselves are never served from the public invitation. */
export async function GET() {
  try {
    const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
    return NextResponse.json({ success: true, count: blobs.length });
  } catch (err) {
    console.error('[api/rsvp] count failed:', err);
    return NextResponse.json({ success: false, error: 'store_unavailable' }, { status: 503 });
  }
}

export async function DELETE() {
  return NextResponse.json({ success: false, error: 'not_allowed' }, { status: 405 });
}
