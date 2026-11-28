/* POST /api/reports        submit a report (stored privately; only City staff can read it)
   GET  /api/reports?ids=…  status of your own reports (ids are random UUIDs only the reporter holds) */
const L = require('./_lib');
const { TYPES, areaAt } = require('../js/areas.js');

const WHEN = ['Happening now', 'Within the last hour', 'Earlier today', 'Yesterday or earlier'];
const STATUS_PUBLIC = ['id', 'ref', 'status', 'statusNote', 'updatedAt'];

module.exports = async (req, res) => {
  if (!L.storeReady(res)) return;
  try {
    if (req.method === 'GET') {
      const ids = String(req.query.ids || '').split(',').filter(L.isId).slice(0, 30);
      const rows = await Promise.all(ids.map((id) => L.readJSON(`reports/${id}.json`).catch(() => null)));
      return L.send(res, 200, rows.filter(Boolean).map((r) => Object.fromEntries(STATUS_PUBLIC.map((k) => [k, r[k]]))));
    }
    if (req.method !== 'POST') return L.send(res, 405, { error: 'Method not allowed' });

    const b = L.body(req);
    const lat = Number(b.lat), lng = Number(b.lng);
    if (!TYPES.includes(b.type)) return L.send(res, 400, { error: 'Choose what type of issue this is.' });
    if (!WHEN.includes(b.when)) return L.send(res, 400, { error: 'Say when it happened.' });
    if (!L.inRichmond(lat, lng)) return L.send(res, 400, { error: 'The location must be in Richmond.' });
    const note = L.clean(b.note, 1000);
    if (b.type === 'other' && note.length < 10) return L.send(res, 400, { error: 'Please describe the issue.' });
    if (!b.anon && L.clean(b.name, 80).length < 2) return L.send(res, 400, { error: 'Add your name or report anonymously.' });

    const answers = {};
    for (const [k, v] of Object.entries(b.answers || {}).slice(0, 12)) {
      answers[L.clean(k, 40)] = Array.isArray(v) ? v.slice(0, 10).map((x) => L.clean(x, 80)) : L.clean(v, 120);
    }
    const id = L.newId(), now = Date.now();
    let hasPhoto = false;
    const m = /^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(String(b.photo || ''));
    if (m) {
      const buf = Buffer.from(m[2], 'base64');
      if (buf.length <= 3 * 1024 * 1024) { await L.writeFile(`reports/${id}.jpg`, buf, `image/${m[1]}`); hasPhoto = true; }
    }
    const area = areaAt(lat, lng);
    const rec = {
      id, ref: L.refOf(id), type: b.type, when: b.when, answers, note,
      lat: Math.round(lat * 1e5) / 1e5, lng: Math.round(lng * 1e5) / 1e5, addr: L.clean(b.addr, 160), area: area ? area.id : null,
      anon: !!b.anon, name: b.anon ? '' : L.clean(b.name, 80), phone: b.anon ? '' : L.clean(b.phone, 30),
      hasPhoto, ts: now, status: 'Received', statusNote: '', updatedAt: now
    };
    await L.writeJSON(`reports/${id}.json`, rec);
    // tiny marker so area statistics can be counted without opening any report
    await L.writeFile(`stats/${rec.area || 'none'}__${rec.type}__${id}.txt`, '1', 'text/plain');
    return L.send(res, 201, { id, ref: rec.ref, status: rec.status, ts: now, area: rec.area });
  } catch (e) {
    console.error(e);
    return L.send(res, 500, { error: 'Could not save the report. Please try again.' });
  }
};
