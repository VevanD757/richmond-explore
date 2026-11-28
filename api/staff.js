/* City staff API — every call needs the x-staff-key header (STAFF_PASSCODE env var).
   GET  ?kind=ping | events | reports      GET ?photo=<reportId>
   POST { kind: 'event', id, action: approve|changes|decline, note }
        { kind: 'report', id, status, note }
        { kind: 'event' | 'report', id, action: 'delete' } */
const L = require('./_lib');

const REPORT_STATUS = ['Received', 'In review', 'In progress', 'Resolved', 'Closed'];
const EVENT_ACTION = { approve: 'approved', changes: 'changes', decline: 'declined' };
const PUBLIC = ['id', 'title', 'cat', 'date', 'start', 'end', 'place', 'addr', 'lat', 'lng', 'desc', 'organizer', 'cost', 'expected', 'approvedAt'];

module.exports = async (req, res) => {
  if (!L.staffOK(req)) return L.send(res, 401, { error: 'Wrong or missing staff passcode.' });
  if (!L.storeReady(res)) return;
  try {
    if (req.method === 'GET') {
      if (req.query.photo) {
        if (!L.isId(req.query.photo)) return L.send(res, 400, { error: 'Bad id' });
        const r = await L.stream(`reports/${req.query.photo}.jpg`);
        if (!r) return L.send(res, 404, { error: 'No photo' });
        res.setHeader('Content-Type', r.blob.contentType || 'image/jpeg');
        res.setHeader('Cache-Control', 'private, max-age=300');
        return res.end(Buffer.from(await new Response(r.stream).arrayBuffer()));
      }
      if (req.query.kind === 'ping') return L.send(res, 200, { ok: true });
      if (req.query.kind === 'events') {
        const rows = await L.readMany(await L.listAll('events/'));
        return L.send(res, 200, rows.sort((a, b) => b.submittedAt - a.submittedAt));
      }
      if (req.query.kind === 'reports') {
        const blobs = (await L.listAll('reports/')).filter((b) => b.pathname.endsWith('.json'))
          .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt)).slice(0, 200);
        const rows = await L.readMany(blobs);
        return L.send(res, 200, rows.sort((a, b) => b.ts - a.ts));
      }
      return L.send(res, 400, { error: 'Unknown kind' });
    }
    if (req.method !== 'POST') return L.send(res, 405, { error: 'Method not allowed' });

    const b = L.body(req);
    if (!L.isId(b.id)) return L.send(res, 400, { error: 'Bad id' });
    const note = L.clean(b.note, 500), now = Date.now();
    if (b.action === 'delete') {
      if (b.kind === 'event') { await L.remove(`events/${b.id}.json`); await L.remove(`approved/${b.id}.json`); return L.send(res, 200, { deleted: true }); }
      if (b.kind === 'report') {
        const rep = await L.readJSON(`reports/${b.id}.json`);
        if (rep) await L.remove(`stats/${rep.area || 'none'}__${rep.type}__${b.id}.txt`);
        await L.remove(`reports/${b.id}.json`); await L.remove(`reports/${b.id}.jpg`);
        return L.send(res, 200, { deleted: true });
      }
    }
    if (b.kind === 'event') {
      const status = EVENT_ACTION[b.action];
      if (!status) return L.send(res, 400, { error: 'Bad action' });
      const ev = await L.readJSON(`events/${b.id}.json`);
      if (!ev) return L.send(res, 404, { error: 'Event not found' });
      Object.assign(ev, { status, reviewNote: note, updatedAt: now, reviewedAt: now });
      if (status === 'approved') ev.approvedAt = now;
      await L.writeJSON(`events/${b.id}.json`, ev);
      if (status === 'approved') await L.writeJSON(`approved/${b.id}.json`, Object.fromEntries(PUBLIC.map((k) => [k, ev[k]])));
      else await L.remove(`approved/${b.id}.json`);
      return L.send(res, 200, ev);
    }
    if (b.kind === 'report') {
      if (!REPORT_STATUS.includes(b.status)) return L.send(res, 400, { error: 'Bad status' });
      const rep = await L.readJSON(`reports/${b.id}.json`);
      if (!rep) return L.send(res, 404, { error: 'Report not found' });
      Object.assign(rep, { status: b.status, statusNote: note, updatedAt: now });
      await L.writeJSON(`reports/${b.id}.json`, rep);
      return L.send(res, 200, rep);
    }
    return L.send(res, 400, { error: 'Unknown kind' });
  } catch (e) {
    console.error(e);
    return L.send(res, 500, { error: 'Server error' });
  }
};
