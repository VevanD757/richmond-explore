/* GET /api/safety — area safety scores. Returns counts per neighbourhood only, never individual reports. */
const L = require('./_lib');
const { summarize, AREAS } = require('../js/areas.js');

module.exports = async (req, res) => {
  let reports = [];
  try {
    if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) {
      const centre = Object.fromEntries(AREAS.map((a) => [a.id, { lat: (a.box[1] + a.box[3]) / 2, lng: (a.box[0] + a.box[2]) / 2 }]));
      const blobs = await L.listAll('stats/', 20000);
      reports = blobs.map((b) => {
        const [area, type] = b.pathname.slice(6).split('__');
        const c = centre[area];
        return c ? { type, lat: c.lat, lng: c.lng, ts: new Date(b.uploadedAt).getTime() } : null;
      }).filter(Boolean);
    }
  } catch (e) { console.error(e); }
  return L.send(res, 200, { updatedAt: Date.now(), areas: summarize(reports) }, 'public, s-maxage=300, stale-while-revalidate=900');
};
