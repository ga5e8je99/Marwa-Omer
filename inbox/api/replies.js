const { list, get } = require('@vercel/blob');

const PREFIX = 'rsvps/';

async function readOne(pathname) {
  const found = await get(pathname, { access: 'private', useCache: false });
  if (!found || !found.stream) return null;
  const text = await new Response(found.stream).text();
  const raw = JSON.parse(text);
  const name = String(raw.name || '').trim().replace(/\s+/g, ' ').slice(0, 120);
  if (!name) return null;
  return {
    id: String(raw.id || pathname),
    name,
    attending: raw.attending === 'no' ? 'no' : 'yes',
    guests: Math.min(Math.max(parseInt(raw.guests, 10) || 1, 1), 20),
    text: String(raw.message || '').trim().slice(0, 1000),
    submittedAt: String(raw.submittedAt || ''),
  };
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.setHeader('Referrer-Policy', 'no-referrer');

  if (req.method !== 'GET') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }

  try {
    const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
    const ordered = blobs.slice().sort(function (a, b) {
      return new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime();
    });

    const settled = await Promise.all(
      ordered.map(function (b) {
        return readOne(b.pathname).catch(function () { return null; });
      })
    );
    const replies = settled.filter(Boolean);

    const byGuest = new Map();
    replies.forEach(function (r) {
      const key = r.name.toLowerCase();
      if (!byGuest.has(key)) {
        byGuest.set(key, { key, name: r.name, messages: [] });
      }
      byGuest.get(key).messages.push({
        id: r.id,
        text: r.text,
        attending: r.attending,
        guests: r.guests,
        submittedAt: r.submittedAt,
      });
    });

    const threads = Array.from(byGuest.values()).map(function (t) {
      t.messages.sort(function (a, b) {
        return new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime();
      });
      const last = t.messages[t.messages.length - 1];
      return {
        key: t.key,
        name: t.name,
        attending: last.attending,
        guests: last.guests,
        latest: last.submittedAt,
        messages: t.messages,
      };
    });

    threads.sort(function (a, b) {
      return new Date(b.latest).getTime() - new Date(a.latest).getTime();
    });

    const attendingYes = threads.filter(function (t) { return t.attending !== 'no'; }).length;

    res.status(200).json({
      count: replies.length,
      guests: threads.length,
      attendingYes,
      attendingNo: threads.length - attendingYes,
      updatedAt: new Date().toISOString(),
      threads,
    });
  } catch (err) {
    console.error('[replies] read failed', err);
    res.status(500).json({ error: 'read_failed' });
  }
};
