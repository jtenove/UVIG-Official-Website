// Serves a one-event calendar file (.ics) built from the query string.
// iPhones and iPads need a real URL that answers with a calendar content type
// to offer "Add to Calendar"; they ignore generated downloads and data: links.
//
// GET /api/calendar?title=...&start=20261202T180000Z&end=20261202T193000Z&location=...&desc=...&uid=...

function clean(v, max) {
  return String(Array.isArray(v) ? v[0] : (v || '')).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').slice(0, max);
}
function esc(t) {
  return t.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/;/g, '\;').replace(/,/g, '\\,');
}
function fold(line) {
  const bytes = Buffer.from(line, 'utf8');
  if (bytes.length <= 75) return line;
  const out = [];
  let i = 0, limit = 75;
  while (i < bytes.length) {
    let end = Math.min(i + limit, bytes.length);
    while (end < bytes.length && (bytes[end] & 0xC0) === 0x80) end--;
    out.push((i ? ' ' : '') + bytes.slice(i, end).toString('utf8'));
    i = end; limit = 74;
  }
  return out.join('\r\n');
}

module.exports = function handler(req, res) {
  const q = req.query || Object.fromEntries(new URL(req.url, 'http://x').searchParams);
  const stamp = /^\d{8}T\d{6}Z$/;
  const start = clean(q.start, 20), end = clean(q.end, 20);
  const title = clean(q.title, 200);
  if (!stamp.test(start) || !stamp.test(end) || !title) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Bad calendar request');
    return;
  }
  const uid = clean(q.uid, 80).replace(/[^A-Za-z0-9._-]/g, '') || 'event';
  const now = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//UVIG//Events//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}@uvicinvestmentgroup.com`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${esc(title)}`,
    `DESCRIPTION:${esc(clean(q.desc, 1500))}`,
    `LOCATION:${esc(clean(q.location, 300))}`,
    'END:VEVENT', 'END:VCALENDAR'
  ].map(fold);
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', `inline; filename="${uid}.ics"`);
  res.setHeader('Cache-Control', 'no-store');
  res.end(lines.join('\r\n') + '\r\n');
};
