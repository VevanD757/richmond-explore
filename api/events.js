/* GET  /api/events          approved events (public)
   GET  /api/events?ids=…    review status of your own submissions
   POST /api/events          submit an event request for City review (not public until approved) */
const L = require('./_lib');

const CATS = ['events', 'study', 'volunteer', 'youth', 'sports', 'arts', 'outdoors', 'seniors'];
const SIZES = ['Under 25', '25–100', '100–500', '500+'];
const PUBLIC = ['id', 'title', 'cat', 'date', 'start', 'end', 'place', 'addr', 'lat', 'lng', 'desc', 'organizer', 'cost', 'expected', 'approvedAt'];
const pick = (o, keys) => Object.fromEntries(keys.map((k) => [k, o[k]]));
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

module.exports = async (req, res) => {
  if (!L.storeReady(res)) return;
  try {
    if (req.method === 'GET') {
      if (req.query.ids) {
        const ids = String(req.query.ids).split(',').filter(L.isId).slice(0, 30);
        const rows = await Promise.all(ids.map((id) => L.readJSON(`events/${id}.json`).catch(() => null)));
        return L.send(res, 200, rows.filter(Boolean).map((e) => pick(e, ['id', 'status', 'reviewNote', 'updatedAt'])));
      }
      const today = new Date(Date.now() - 8 * 3600000).toISOString().slice(0, 10); // Pacific-ish
      const rows = await L.readMany(await L.listAll('approved/'));
      return L.send(res, 200, rows.filter((e) => e.date >= today).map((e) => pick(e, PUBLIC)), 'public, s-maxage=60, stale-while-revalidate=300');
    }
    if (req.method !== 'POST') return L.send(res, 405, { error: 'Method not allowed' });

    const b = L.body(req);
    const lat = Number(b.lat), lng = Number(b.lng);
    const title = L.clean(b.title, 80), desc = L.clean(b.desc, 1500), organizer = L.clean(b.organizer, 80), contact = L.clean(b.contact, 120);
    const errors = [];
    if (title.length < 4) errors.push('event name');
    if (!CATS.includes(b.cat)) errors.push('category');
    const date = String(b.date || '');
    const today = new Date(Date.now() - 8 * 3600000).toISOString().slice(0, 10);
    const max = new Date(Date.now() + 366 * 86400000).toISOString().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date < today || date > max) errors.push('a date within the next year');
    if (!TIME.test(b.start || '') || !TIME.test(b.end || '') || b.end <= b.start) errors.push('start and end time');
    if (!L.inRichmond(lat, lng)) errors.push('a location in Richmond');
    if (L.clean(b.place, 80).length < 3) errors.push('venue / place name');
    if (desc.length < 20) errors.push('a description (20+ characters)');
    if (organizer.length < 2) errors.push('organizer name');
    if (contact.length < 5) errors.push('contact email or phone');
    if (!SIZES.includes(b.expected)) errors.push('expected attendance');
    if (b.agree !== true) errors.push('confirmation');
    if (errors.length) return L.send(res, 400, { error: 'Missing or invalid: ' + errors.join(', ') + '.' });

    const id = L.newId(), now = Date.now();
    const rec = {
      id, title, cat: b.cat, date, start: b.start, end: b.end,
      place: L.clean(b.place, 80), addr: L.clean(b.addr, 160), lat: Math.round(lat * 1e5) / 1e5, lng: Math.round(lng * 1e5) / 1e5,
      desc, organizer, contact, cost: L.clean(b.cost, 40) || 'Free', expected: b.expected,
      status: 'pending', reviewNote: '', submittedAt: now, updatedAt: now
    };
    await L.writeJSON(`events/${id}.json`, rec);
    return L.send(res, 201, { id, status: rec.status, submittedAt: now });
  } catch (e) {
    console.error(e);
    return L.send(res, 500, { error: 'Could not submit the event. Please try again.' });
  }
};
