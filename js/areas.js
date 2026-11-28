/* Richmond neighbourhood areas + safety scoring.
   Shared by the browser (window.RX_SAFETY) and the API (require('../js/areas.js')).
   Boundaries are approximate and follow Richmond's major road grid. */
(function (root) {
  // [west lng, south lat, east lng, north lat], intensity = relative baseline report volume
  const AREAS = [
    { id: 'sea-island', name: 'Sea Island', box: [-123.215, 49.180, -123.150, 49.205], k: 0.5 },
    { id: 'thompson', name: 'Thompson', box: [-123.205, 49.1565, -123.1545, 49.180], k: 0.6 },
    { id: 'seafair', name: 'Seafair', box: [-123.205, 49.141, -123.1545, 49.1565], k: 0.45 },
    { id: 'steveston', name: 'Steveston', box: [-123.205, 49.118, -123.1545, 49.141], k: 0.55 },
    { id: 'city-centre', name: 'City Centre', box: [-123.1545, 49.1565, -123.1225, 49.196], k: 1.5 },
    { id: 'bridgeport', name: 'Bridgeport', box: [-123.1225, 49.185, -123.056, 49.200], k: 1.1 },
    { id: 'west-cambie', name: 'West Cambie', box: [-123.1225, 49.170, -123.0915, 49.185], k: 0.8 },
    { id: 'east-cambie', name: 'East Cambie', box: [-123.0915, 49.170, -123.056, 49.185], k: 0.6 },
    { id: 'garden-city', name: 'Garden City', box: [-123.1225, 49.1565, -123.0915, 49.170], k: 0.7 },
    { id: 'broadmoor', name: 'Broadmoor', box: [-123.1545, 49.134, -123.1085, 49.1565], k: 0.7 },
    { id: 'shellmont', name: 'Shellmont', box: [-123.1085, 49.134, -123.056, 49.170], k: 0.5 },
    { id: 'gilmore', name: 'Gilmore', box: [-123.1545, 49.118, -123.1085, 49.134], k: 0.3 },
    { id: 'ironwood', name: 'Ironwood', box: [-123.1085, 49.122, -123.056, 49.134], k: 0.75 },
    { id: 'east-richmond', name: 'East Richmond', box: [-123.056, 49.134, -122.990, 49.200], k: 0.25 },
    { id: 'hamilton', name: 'Hamilton', box: [-122.990, 49.155, -122.955, 49.190], k: 0.4 }
  ];

  const TYPES = ['overdose', 'needles', 'suspicious', 'vandalism', 'dumping', 'road', 'light', 'noise', 'animal', 'other'];
  // typical monthly reports for an area with k = 1
  const BASE = { overdose: 4, needles: 6, suspicious: 7, vandalism: 6, dumping: 5, road: 5, light: 4, noise: 4, animal: 2, other: 2 };
  // how much each type lowers the safety score
  const WEIGHT = { overdose: 3, needles: 2, suspicious: 2, vandalism: 1.2, dumping: 0.6, road: 0.3, light: 0.4, noise: 0.6, animal: 0.2, other: 0.4 };

  function areaAt(lat, lng) {
    return AREAS.find((a) => lng >= a.box[0] && lat >= a.box[1] && lng < a.box[2] && lat < a.box[3]) || null;
  }

  // deterministic pseudo-random so every device shows the same baseline
  function rand(seed) { let x = 0; for (const c of seed) x = (x * 31 + c.charCodeAt(0)) >>> 0; x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return (x % 10000) / 10000; }

  // Baseline (sample) counts so the scores aren't empty before real reports build up.
  function baseline(area, period) {
    const out = {};
    for (const t of TYPES) out[t] = Math.round(BASE[t] * area.k * (0.8 + 0.4 * rand(area.id + t + period)));
    return out;
  }

  function score(byType) {
    let w = 0; for (const t of TYPES) w += (byType[t] || 0) * WEIGHT[t];
    return Math.max(5, Math.min(99, Math.round(100 - w * 0.6)));
  }

  function level(s) {
    if (s >= 85) return { label: 'Very safe', color: '#22c55e' };
    if (s >= 70) return { label: 'Safe', color: '#84cc16' };
    if (s >= 55) return { label: 'Moderate', color: '#f59e0b' };
    return { label: 'Use caution', color: '#f97316' };
  }

  /* Build the public summary. `reports` = [{type, lat, lng, ts}] — only counts leave this function. */
  function summarize(reports, now = Date.now()) {
    const DAY = 86400000;
    const monthKey = new Date(now).toISOString().slice(0, 7);
    const prevKey = new Date(now - 30 * DAY).toISOString().slice(0, 7) + '-prev';
    return AREAS.map((a) => {
      const cur = baseline(a, monthKey), prev = baseline(a, prevKey);
      for (const r of reports) {
        if (!TYPES.includes(r.type)) continue;
        const ar = areaAt(r.lat, r.lng); if (!ar || ar.id !== a.id) continue;
        const age = now - r.ts;
        if (age < 30 * DAY) cur[r.type]++; else if (age < 60 * DAY) prev[r.type]++;
      }
      const total = TYPES.reduce((s, t) => s + cur[t], 0), prevTotal = TYPES.reduce((s, t) => s + prev[t], 0);
      const s = score(cur);
      return { id: a.id, name: a.name, box: a.box, score: s, level: level(s), total, prevTotal, byType: cur };
    });
  }

  const api = { AREAS, TYPES, areaAt, summarize, score, level };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.RX_SAFETY = api;
})(typeof self !== 'undefined' ? self : this);
