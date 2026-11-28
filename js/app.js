/* Richmond Explore — app logic */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IC = (n) => `/assets/icons/${n}.png`;
  const AV = (i) => `/assets/avatars/${RX.PEOPLE[i % RX.PEOPLE.length].av}.jpg`;
  const SAFE = window.RX_SAFETY;
  const DEFAULT_CENTER = { lat: 49.1632, lng: -123.1352 };
  const BOUNDS = { s: 49.08, n: 49.24, w: -123.26, e: -122.94 };
  const inRichmond = (lat, lng) => lat > BOUNDS.s && lat < BOUNDS.n && lng > BOUNDS.w && lng < BOUNDS.e;
  const CAT_ICON = { events: 'event', study: 'library', volunteer: 'volunteer', youth: 'learn', sports: 'sports', arts: 'arts', outdoors: 'park', seniors: 'heart', quest: 'target', jobs: 'job' };

  /* ---------------- icons ---------------- */
  const S = (p) => `<svg class="i" viewBox="0 0 24 24">${p}</svg>`;
  const I = {
    explore: `<svg class="i" viewBox="0 0 24 24" style="stroke:none"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M15.8 8.2l-2.3 5.3-5.3 2.3 2.3-5.3z" fill="var(--needle,#fff)"/></svg>`,
    activity: `<svg class="i" viewBox="0 0 24 24" style="stroke:none;fill:currentColor"><circle cx="12" cy="5.2" r="3.2"/><path d="M8.2 9.6h7.6c1 0 1.8.8 1.8 1.8v4.2c0 .8-.6 1.4-1.4 1.4h-.9l-.6 4.4c-.1.5-.5.8-1 .8h-3.4c-.5 0-.9-.3-1-.8L8.7 17h-.9c-.8 0-1.4-.6-1.4-1.4v-4.2c0-1 .8-1.8 1.8-1.8z"/></svg>`,
    quests: `<svg class="i" viewBox="0 0 24 24" style="stroke:none;fill:currentColor"><path d="M12 2.5l9.2 4.6c.6.3.6 1.1 0 1.4L12 13.1 2.8 8.5c-.6-.3-.6-1.1 0-1.4z"/><path d="M4.6 11.6L12 15.3l7.4-3.7 1.8.9c.6.3.6 1.1 0 1.4L12 18.5l-9.2-4.6c-.6-.3-.6-1.1 0-1.4z" opacity=".85"/><path d="M4.6 16.4L12 20.1l7.4-3.7 1.8.9c.6.3.6 1.1 0 1.4L12 23.3l-9.2-4.6c-.6-.3-.6-1.1 0-1.4z" opacity=".7" transform="translate(0 -1.6)"/></svg>`,
    profile: `<svg class="i" viewBox="0 0 24 24" style="stroke:none;fill:currentColor"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 4a3.4 3.4 0 110 6.8A3.4 3.4 0 0112 6zm0 14a7.9 7.9 0 01-6-2.8c.4-2.1 3.3-3.4 6-3.4s5.6 1.3 6 3.4a7.9 7.9 0 01-6 2.8z"/></svg>`,
    plus: S('<path d="M12 5v14M5 12h14"/>'),
    dots: `<svg class="i" viewBox="0 0 24 24" style="stroke:none;fill:currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>`,
    locate: S('<path d="M21 3L3 10.5l7.5 3 3 7.5z"/>'),
    clock: S('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    pin: S('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    money: S('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>'),
    x: S('<path d="M18 6L6 18M6 6l12 12"/>'),
    back: S('<path d="M15 18l-6-6 6-6"/>'),
    share: S('<path d="M4 12v7a2 2 0 002 2h12a2 2 0 002-2v-7M16 6l-4-4-4 4M12 2v13"/>'),
    nav: S('<path d="M3 11l18-8-8 18-2-8z"/>'),
    userplus: S('<circle cx="10" cy="8" r="4"/><path d="M2.5 21c.8-3.7 3.8-6 7.5-6 1.6 0 3 .4 4.2 1.2M19 14v6M16 17h6"/>'),
    search: S('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
    check: S('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    map: S('<path d="M9 4L3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'),
    keyboard: S('<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>'),
    gps: S('<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>'),
    star: `<svg class="i" viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>`,
    play: `<svg class="i" viewBox="0 0 24 24"><path d="M6 3.5v17l14-8.5z"/></svg>`,
    chev: S('<path d="M9 6l6 6-6 6"/>'),
    trash: S('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
    image: S('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>'),
    lock: S('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>'),
    shield: S('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>')
  };
  $$('.ti').forEach((e) => (e.innerHTML = I[e.dataset.i] || ''));
  $('#menuBtn').innerHTML = I.dots;
  $('#locateBtn').innerHTML = I.locate;

  /* ---------------- state ---------------- */
  const KEY = 'rx-state-v2';
  const defaults = {
    name: 'Alex', avatar: 13, xp: 1240, gold: 380,
    joined: { dumpling: Date.now() - 86400000 }, completed: { libpass: Date.now() - 3 * 86400000 },
    myReports: [], myEvents: [], anon: true, tilt: true, firstRun: Date.now(), lastSeen: null,
    layers: { opps: true, safety: false, friends: true, zones: true, labels: false }
  };
  let st;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved) st = Object.assign({}, defaults, saved);
    else { // carry over progress from the first version of the app
      const old = JSON.parse(localStorage.getItem('rx-state-v1') || '{}');
      st = Object.assign({}, defaults, ['name', 'avatar', 'xp', 'gold', 'joined', 'completed', 'anon', 'tilt'].reduce((o, k) => (old[k] != null && (o[k] = old[k]), o), {}));
    }
  } catch { st = { ...defaults }; }
  st.layers = Object.assign({}, defaults.layers, st.layers || {});
  if (st.lastSeen == null) st.lastSeen = st.firstRun - 4 * 3600000;
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(st)); }
    catch { st.myReports.forEach((r, i) => { if (i > 2) delete r.photo; }); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} }
  };
  save();

  const typeOf = (id) => RX.REPORT_TYPES.find((t) => t.id === id) || RX.REPORT_TYPES.at(-1);
  const catOf = (id) => RX.CATS.find((c) => c.id === id) || {};
  let me = { ...DEFAULT_CENTER, real: false };
  let filter = 'all';

  /* ---------------- utils ---------------- */
  const hash = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  const goingAvatars = (o, n = 3) => { if (!o.going) return []; const h = hash(o.id); const out = []; for (let k = 0; out.length < Math.min(n, o.going); k++) { const i = (h + k * 5) % RX.PEOPLE.length; if (!out.includes(i) && i !== st.avatar) out.push(i); } return out; };
  const dist = (a, b) => { const R = 6371e3, t = Math.PI / 180; const dLa = (b.lat - a.lat) * t, dLo = (b.lng - a.lng) * t; const x = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * t) * Math.cos(b.lat * t) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
  const fmtDist = (m) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(m < 10000 ? 1 : 0)} km`);
  const ago = (ts) => { const m = Math.max(0, Math.round((Date.now() - ts) / 60000)); if (m < 1) return 'just now'; if (m < 60) return `${m} min ago`; const h = Math.round(m / 60); if (h < 24) return `${h} hr ago`; const d = Math.round(h / 24); return `${d} day${d > 1 ? 's' : ''} ago`; };
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const fmtTime = (t) => { let [h, m] = t.split(':').map(Number); const ap = h >= 12 && h < 24 ? 'PM' : 'AM'; h = h % 12 || 12; return m ? `${h}:${String(m).padStart(2, '0')} ${ap}` : `${h} ${ap}`; };
  const dayLabel = (d) => { if (d === 0) return 'Today'; if (d === 1) return 'Tomorrow'; const dt = new Date(); dt.setDate(dt.getDate() + d); return dt.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' }); };
  const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const daysUntil = (iso) => { const [y, m, d] = iso.split('-').map(Number); const t = new Date(); return Math.round((new Date(y, m - 1, d) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 86400000); };
  const fmtDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' }); };
  const isLive = (o) => { if (o.anytime) return true; if (o.d !== 0 || o.cat === 'jobs') return false; const n = new Date(); const now = n.getHours() * 60 + n.getMinutes(); return now >= toMin(o.s) && now <= toMin(o.e); };
  const WDN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  // weekly events (wd = weekday) always point at their next session
  function normalizeOpps() {
    const n = new Date(), wdNow = n.getDay(), mins = n.getHours() * 60 + n.getMinutes();
    for (const o of RX.OPPS) if (o.wd != null) { let d = (o.wd - wdNow + 7) % 7; if (d === 0 && mins > toMin(o.e)) d = 7; o.d = d; }
  }
  const whenText = (o) => {
    if (o.anytime) return 'Open anytime · self-guided';
    if (o.wd != null && o.cat !== 'jobs') return `Every ${WDN[o.wd]} · ${fmtTime(o.s)} – ${fmtTime(o.e)}${o.d === 0 ? ' · today' : o.d === 1 ? ' · tomorrow' : ''}`;
    if (o.cat === 'jobs') return `${o.dateLabel || 'Apply by'} ${dayLabel(o.d)}`;
    return `${dayLabel(o.d)} · ${fmtTime(o.s)} – ${o.e === '23:59' ? 'late' : fmtTime(o.e)}`;
  };
  const sortKey = (o) => (o.anytime ? 0 : o.d * 1440 + toMin(o.s));
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const initialsAvatar = (name) => {
    const ini = name.split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    const hue = hash(name) % 360;
    return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" fill="hsl(${hue},55%,52%)"/><text x="48" y="60" font-family="Arial,sans-serif" font-size="38" font-weight="700" fill="#fff" text-anchor="middle">${ini.replace(/[<&]/g, '')}</text></svg>`);
  };
  const creatorOf = (o) => (o.byName ? { name: o.byName, av: initialsAvatar(o.byName) } : { name: RX.PEOPLE[o.by].name, av: AV(o.by) });

  let toastT;
  const toast = (msg, ms = 2600) => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); };

  async function api(path, opts = {}) {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), opts.timeout || 20000);
    try {
      const r = await fetch('/api/' + path, { method: opts.method || 'GET', headers: { 'Content-Type': 'application/json' }, body: opts.body ? JSON.stringify(opts.body) : undefined, signal: ctl.signal });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || `Server error (${r.status})`);
      return j;
    } catch (e) { throw new Error(e.name === 'AbortError' ? 'The connection timed out.' : e.message === 'Failed to fetch' ? 'No connection — check your internet and try again.' : e.message); }
    finally { clearTimeout(tm); }
  }

  /* ---------------- geocoding ---------------- */
  const geoCache = new Map();
  const nearestPlace = (lat, lng) => {
    let best = null, bd = 1e9;
    for (const o of RX.OPPS) { const d = dist({ lat, lng }, o); if (d < bd) { bd = d; best = o; } }
    return bd < 600 ? `Near ${best.place}, Richmond` : `${lat.toFixed(5)}, ${lng.toFixed(5)} · Richmond, BC`;
  };
  async function reverseGeocode(lat, lng) {
    const k = lat.toFixed(4) + ',' + lng.toFixed(4);
    if (geoCache.has(k)) return geoCache.get(k);
    try {
      const ctl = new AbortController(); setTimeout(() => ctl.abort(), 5000);
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`, { signal: ctl.signal, headers: { 'Accept-Language': 'en' } });
      const j = await r.json(); const a = j.address || {};
      const street = [a.house_number, a.road || a.pedestrian || a.footway || a.path].filter(Boolean).join(' ');
      const named = j.name && j.name !== a.road ? j.name : '';
      const out = (named ? named + (street ? ', ' + street : '') : street || a.neighbourhood || a.suburb || '') || nearestPlace(lat, lng);
      const full = /Richmond/.test(out) ? out : `${out}, Richmond`;
      geoCache.set(k, full); return full;
    } catch { return nearestPlace(lat, lng); }
  }
  async function searchAddress(q) {
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=ca&bounded=1&viewbox=${BOUNDS.w},${BOUNDS.n},${BOUNDS.e},${BOUNDS.s}&q=${encodeURIComponent(q)}`, { headers: { 'Accept-Language': 'en' } });
      const j = await r.json();
      return j.map((x) => ({ lat: +x.lat, lng: +x.lon, label: x.display_name.split(',').slice(0, 3).join(',') }));
    } catch { return []; }
  }
  function getPosition(timeout = 8000) {
    return new Promise((res) => {
      if (!navigator.geolocation) return res(null);
      navigator.geolocation.getCurrentPosition((p) => res({ lat: p.coords.latitude, lng: p.coords.longitude, acc: p.coords.accuracy }), () => res(null), { enableHighAccuracy: true, timeout, maximumAge: 30000 });
    });
  }

  /* ---------------- safety data ---------------- */
  let safety = SAFE.summarize([]);
  const areaById = (id) => safety.find((a) => a.id === id);
  async function loadSafety() {
    try { const j = await api('safety'); if (Array.isArray(j.areas) && j.areas.length) safety = j.areas; } catch {}
    updateAreasSource(); if (safetyVisible()) renderMarkers();
  }
  const safetyVisible = () => filter === 'safety' || (st.layers.safety && filter === 'all');

  /* ---------------- approved community events ---------------- */
  function toOpp(e) {
    return {
      id: 'ev-' + e.id, evId: e.id, community: true, cat: e.cat, icon: CAT_ICON[e.cat] || 'event', title: e.title, place: e.place,
      addr: e.addr, lat: e.lat, lng: e.lng, d: daysUntil(e.date), date: e.date, s: e.start, e: e.end, xp: 60, gold: 30, going: 0,
      byName: e.organizer, desc: e.desc, cost: e.cost
    };
  }
  async function loadEvents() {
    try {
      const list = await api('events');
      RX.OPPS = RX.OPPS.filter((o) => !o.community).concat(list.map(toOpp).filter((o) => o.d >= 0 && o.d < 400));
      renderChips(); renderMarkers(); applyLayerVisibility();
    } catch {}
  }

  /* ---------------- map ---------------- */
  const style = {
    version: 8,
    sources: {
      sat: { type: 'raster', tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'], tileSize: 256, maxzoom: 19, attribution: 'Imagery © Esri, Maxar, Earthstar Geographics · Places © OpenStreetMap contributors' },
      labels: { type: 'raster', tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'], tileSize: 256, maxzoom: 19 },
      roads: { type: 'raster', tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}'], tileSize: 256, maxzoom: 19 }
    },
    layers: [
      { id: 'sat', type: 'raster', source: 'sat', paint: { 'raster-saturation': 0.18, 'raster-contrast': 0.08, 'raster-fade-duration': 150 } },
      { id: 'roads', type: 'raster', source: 'roads', layout: { visibility: 'none' }, paint: { 'raster-opacity': 0.7 } },
      { id: 'labels', type: 'raster', source: 'labels', layout: { visibility: 'none' } }
    ]
  };
  const map = new maplibregl.Map({
    container: 'map', style, center: [-123.1395, 49.158], zoom: 12.6, pitch: 30, bearing: 0,
    maxPitch: 70, minZoom: 10.5, maxZoom: 19, attributionControl: false,
    maxBounds: [[-123.45, 49.02], [-122.8, 49.32]], fadeDuration: 0
  });
  map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');

  const M = 111320;
  const offset = (lat, lng, dx, dy) => [lng + dx / (M * Math.cos(lat * Math.PI / 180)), lat + dy / M];
  const blob = (lat, lng, r, seed) => { const pts = []; for (let i = 0; i <= 36; i++) { const a = (i % 36) / 36 * Math.PI * 2; const rr = r * (0.78 + 0.16 * Math.sin(3 * a + seed) + 0.1 * Math.cos(5 * a + seed * 2)); pts.push(offset(lat, lng, rr * Math.cos(a), rr * Math.sin(a))); } return [pts]; };
  const rect = (lat, lng, w, h, rot = 0) => { const c = Math.cos(rot), s = Math.sin(rot); const ps = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2], [-w / 2, -h / 2]]; return [ps.map(([x, y]) => offset(lat, lng, x * c - y * s, x * s + y * c))]; };
  const fc = (features) => ({ type: 'FeatureCollection', features });
  const feat = (coords, props) => ({ type: 'Feature', properties: props, geometry: { type: 'Polygon', coordinates: coords } });
  const areaFeatures = () => fc(safety.map((a) => { const [w, s, e, n] = a.box; return feat([[[w, s], [e, s], [e, n], [w, n], [w, s]]], { id: a.id, color: a.level.color, score: a.score }); }));
  function updateAreasSource() { const src = map.getSource && map.getSource('areas'); if (src) src.setData(areaFeatures()); }

  map.on('load', () => {
    const base = RX.OPPS.filter((o) => !o.community);
    const zones = base.filter((o) => o.zone).map((o) => feat(blob(o.lat, o.lng, o.zone, hash(o.id) % 7), { id: o.id }));
    const beams = base.filter((o) => o.beam).map((o) => feat(rect(o.lat, o.lng, 34, 34, 0.3), { id: o.id }));
    const venues = base.filter((o) => o.venue).map((o) => feat(rect(o.lat, o.lng - 0.0003, 95, 60, 0.35), { id: o.id }));
    map.addSource('areas', { type: 'geojson', data: areaFeatures() });
    map.addSource('zones', { type: 'geojson', data: fc(zones) });
    map.addSource('beams', { type: 'geojson', data: fc(beams) });
    map.addSource('venues', { type: 'geojson', data: fc(venues) });
    map.addLayer({ id: 'areas-fill', type: 'fill', source: 'areas', paint: { 'fill-color': ['get', 'color'], 'fill-opacity': 0.3 } });
    map.addLayer({ id: 'areas-line', type: 'line', source: 'areas', paint: { 'line-color': ['get', 'color'], 'line-width': 2.5, 'line-opacity': 0.95 } });
    map.addLayer({ id: 'zones-glow', type: 'line', source: 'zones', paint: { 'line-color': '#9dff6e', 'line-width': 10, 'line-blur': 8, 'line-opacity': 0.55 } });
    map.addLayer({ id: 'zones-fill', type: 'fill', source: 'zones', paint: { 'fill-color': '#7fe04f', 'fill-opacity': 0.36 } });
    map.addLayer({ id: 'zones-line', type: 'line', source: 'zones', paint: { 'line-color': '#c8ffaa', 'line-width': 1.5, 'line-opacity': 0.85 } });
    map.addLayer({ id: 'beams', type: 'fill-extrusion', source: 'beams', paint: { 'fill-extrusion-color': '#8cf06a', 'fill-extrusion-height': 90, 'fill-extrusion-opacity': 0.42 } });
    map.addLayer({ id: 'venues', type: 'fill-extrusion', source: 'venues', paint: { 'fill-extrusion-color': '#b04ef2', 'fill-extrusion-height': 46, 'fill-extrusion-opacity': 0.85 } });
    applyLayerVisibility();
    renderMarkers();
    setTimeout(() => {
      $('#splash').classList.add('hide');
      map.flyTo({ center: [-123.1385, 49.1668], zoom: 14.6, pitch: st.tilt ? 54 : 0, bearing: st.tilt ? -18 : 0, duration: 2600, essential: true });
    }, 450);
    openFromHash();
  });
  setTimeout(() => $('#splash').classList.add('hide'), 4500);

  const rose = $('.compass-rose');
  map.on('rotate', () => { rose.style.transform = `rotate(${-map.getBearing()}deg)`; });
  $('#compassBtn').onclick = () => {
    if (Math.abs(map.getBearing()) > 1) map.easeTo({ bearing: 0, duration: 600 });
    else { st.tilt = map.getPitch() < 10; save(); map.easeTo({ pitch: st.tilt ? 54 : 0, duration: 700 }); toast(st.tilt ? '3D view' : 'Top-down view'); }
  };
  $('#locateBtn').onclick = async () => {
    toast('Finding you…', 1500);
    const p = await getPosition();
    if (p && inRichmond(p.lat, p.lng)) { me = { lat: p.lat, lng: p.lng, real: true }; renderMarkers(); map.flyTo({ center: [p.lng, p.lat], zoom: 16, duration: 1400 }); }
    else { toast(p ? 'You’re outside Richmond — showing City Centre' : 'Location unavailable — showing City Centre'); map.flyTo({ center: [me.lng, me.lat], zoom: 15.5, duration: 1400 }); }
  };

  function applyLayerVisibility() {
    if (!map.isStyleLoaded() || !map.getLayer('areas-fill')) return;
    const vis = (b) => (b ? 'visible' : 'none');
    const ids = visibleOpps().map((o) => o.id);
    ['zones-glow', 'zones-fill', 'zones-line', 'beams'].forEach((l) => { map.setLayoutProperty(l, 'visibility', vis(st.layers.zones)); map.setFilter(l, ['in', ['get', 'id'], ['literal', ids]]); });
    map.setFilter('venues', ['in', ['get', 'id'], ['literal', ids]]);
    ['areas-fill', 'areas-line'].forEach((l) => map.setLayoutProperty(l, 'visibility', vis(safetyVisible())));
    map.setLayoutProperty('labels', 'visibility', vis(st.layers.labels));
    map.setLayoutProperty('roads', 'visibility', vis(st.layers.labels));
  }

  /* ---------------- filtering ---------------- */
  function visibleOpps() {
    if (!st.layers.opps || filter === 'safety') return [];
    if (filter === 'all') return RX.OPPS;
    if (filter === 'live') return RX.OPPS.filter(isLive);
    return RX.OPPS.filter((o) => o.cat === filter);
  }
  function countFor(id) {
    if (id === 'all') return RX.OPPS.length;
    if (id === 'live') return RX.OPPS.filter(isLive).length;
    return RX.OPPS.filter((o) => o.cat === id).length;
  }
  function renderChips() {
    $('#chips').innerHTML = RX.CATS.map((c) => {
      const showCount = c.id !== 'all' && c.id !== 'safety';
      return `<button class="chip glass ${c.id === filter ? 'active' : ''} ${c.id}" data-id="${c.id}" role="tab">${c.id === 'live' ? '<span class="dot-live"></span>' : ''}${c.id === 'safety' ? `<span style="display:grid;width:16px">${I.shield}</span>` : ''}${c.label}${showCount ? `<span class="cnt">${countFor(c.id)}</span>` : ''}</button>`;
    }).join('');
    $$('#chips .chip').forEach((b) => (b.onclick = () => setFilter(b.dataset.id)));
  }
  function setFilter(id) {
    filter = id; renderChips(); applyLayerVisibility(); renderMarkers(); closeSheets();
    if (id === 'safety') {
      loadSafety();
      map.fitBounds([[-123.2, 49.115], [-122.96, 49.205]], { padding: { top: 120, bottom: 120, left: 30, right: 30 }, pitch: Math.min(map.getPitch(), 20), bearing: 0, duration: 900 });
    } else {
      const items = visibleOpps();
      if (id !== 'all' && items.length) {
        const b = new maplibregl.LngLatBounds(); items.forEach((o) => b.extend([o.lng, o.lat]));
        map.fitBounds(b, { padding: { top: 140, bottom: 140, left: 60, right: 80 }, maxZoom: 15.5, duration: 900, pitch: map.getPitch() });
      }
    }
    const chip = $(`#chips .chip[data-id="${id}"]`); chip && chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  /* ---------------- markers ---------------- */
  let markers = [];
  const addMarker = (el, lng, lat, anchor = 'bottom') => { const m = new maplibregl.Marker({ element: el, anchor }).setLngLat([lng, lat]).addTo(map); markers.push(m); return m; };
  const elx = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };
  const stackHTML = (idxs, more) => `<div class="stack">${idxs.map((i) => `<img src="${AV(i)}" alt="">`).join('')}${more > 0 ? `<span class="more">+${more > 99 ? '99' : more}</span>` : ''}</div>`;

  function oppMarker(o, mode) {
    const live = isLive(o) && !o.anytime;
    if (mode === 'callout') {
      const el = elx(`<div class="mk mk-callout">
        <div class="mk-card glass">
          <img class="mk-3d" src="${IC(o.icon)}" alt="">
          <img class="av" src="${creatorOf(o).av}" alt="">
          <span class="t">${esc(o.short || o.title)}</span>
          ${o.going ? `<div class="mk-stack glass">${stackHTML(goingAvatars(o), Math.max(0, o.going - 3))}</div>` : ''}
        </div>
        <div class="mk-stem"></div><div class="mk-foot"></div></div>`);
      el.onclick = (e) => { e.stopPropagation(); openDetail(o); };
      return el;
    }
    const el = elx(`<div class="mk mk-bubble ${live ? 'live' : ''}"><div class="b glass"><img src="${IC(o.icon)}" alt=""></div>${mode === 'label' ? `<div class="lbl glass">${esc(o.title)}</div>` : ''}<div class="mk-stem"></div></div>`);
    el.onclick = (e) => { e.stopPropagation(); openDetail(o); };
    return el;
  }

  function renderMarkers() {
    markers.forEach((m) => m.remove()); markers = [];
    const z = map.getZoom();

    // area safety labels (scores only, never individual reports)
    if (safetyVisible()) {
      for (const a of safety) {
        const [w, s, e, n] = a.box;
        const el = elx(`<div class="mk mk-area glass"><span class="sc" style="background:${a.level.color}">${a.score}</span>${z >= 12.2 ? esc(a.name) : ''}</div>`);
        el.onclick = (ev) => { ev.stopPropagation(); openArea(a.id); };
        addMarker(el, (w + e) / 2, (s + n) / 2, 'center');
      }
    }

    const opps = visibleOpps().slice().sort((a, b) => b.lat - a.lat);
    const callouts = z >= 12.8 ? opps.filter((o) => o.featured) : [];
    const rest = opps.filter((o) => !callouts.includes(o));
    const R = z < 13.3 ? 96 : z < 16 ? 104 : z < 17 ? 60 : 0, clusters = [];
    for (const o of rest) {
      const p = map.project([o.lng, o.lat]);
      const c = R && clusters.find((c) => Math.hypot(c.x - p.x, c.y - p.y) < R);
      if (c) c.items.push(o); else clusters.push({ x: p.x, y: p.y, items: [o] });
    }
    for (const c of clusters) {
      if (c.items.length === 1) { const o = c.items[0]; addMarker(oppMarker(o, z >= 16.3 ? 'callout' : z >= 15.2 ? 'label' : 'bubble'), o.lng, o.lat); continue; }
      const lat = c.items.reduce((s, o) => s + o.lat, 0) / c.items.length, lng = c.items.reduce((s, o) => s + o.lng, 0) / c.items.length;
      const avs = [...new Set(c.items.filter((o) => !o.community).map((o) => o.by))].slice(0, 3);
      const people = c.items.reduce((s, o) => s + o.going, 0);
      const el = elx(`<div class="mk mk-cluster">${c.items.length >= 5 && avs.length ? `<div class="stack-wrap glass">${stackHTML(avs, people - avs.length)}</div>` : ''}<div class="num">${c.items.length}</div><div class="tri"></div></div>`);
      el.onclick = (e) => { e.stopPropagation(); const b = new maplibregl.LngLatBounds(); c.items.forEach((o) => b.extend([o.lng, o.lat])); map.fitBounds(b, { padding: { top: 160, bottom: 160, left: 80, right: 80 }, maxZoom: 16.6, duration: 800, pitch: map.getPitch(), bearing: map.getBearing() }); };
      addMarker(el, lng, lat);
    }
    for (const o of callouts) addMarker(oppMarker(o, 'callout'), o.lng, o.lat);

    if (st.layers.friends && z >= 13.8 && filter !== 'safety') {
      for (const f of RX.FRIENDS.filter((f, i) => i === 0 || z >= 15.6)) {
        const p = RX.PEOPLE[f.p];
        const el = elx(`<div class="mk mk-person"><div class="ptag">${esc(p.name)} nearby</div><div class="ring"><img src="${AV(f.p)}" alt=""></div><div class="mk-stem"></div></div>`);
        el.onclick = (e) => { e.stopPropagation(); toast(`${p.name} ${f.note} · ${fmtDist(dist(me, f))} away`); };
        addMarker(el, f.lng, f.lat);
      }
    }

    if (filter === 'safety') return;
    const meEl = elx(`<div class="mk mk-me ${z < 13 ? 'sm' : ''}"><div class="hex"><img src="${AV(st.avatar)}" alt="You"></div></div>`);
    meEl.onclick = (e) => { e.stopPropagation(); switchTab('profile'); };
    addMarker(meEl, me.lng, me.lat);
  }
  let lastZ = 0;
  map.on('zoomend', () => { const z = map.getZoom(); if (Math.abs(z - lastZ) > 0.05) { lastZ = z; renderMarkers(); } });
  map.on('click', (e) => {
    if (document.body.classList.contains('picking')) return;
    if (safetyVisible() && map.getLayer('areas-fill')) {
      const f = map.queryRenderedFeatures(e.point, { layers: ['areas-fill'] })[0];
      if (f) return openArea(f.properties.id);
    }
    closeSheets();
  });

  /* ---------------- sheets ---------------- */
  const scrim = $('#scrim');
  const MINI = ['#reportInfoSheet', '#menuSheet', '#chooserSheet', '#areaSheet'];
  function openSheet(el, { scrimOn = false } = {}) { el.classList.add('open'); if (scrimOn) scrim.classList.add('on'); }
  function closeSheet(el) { el.classList.remove('open'); el.style.transform = ''; }
  function closeSheets() {
    if ($('#detailSheet').classList.contains('open')) { closeSheet($('#detailSheet')); document.body.classList.remove('detail-open'); map.easeTo({ padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 500 }); if (location.hash) history.replaceState(null, '', location.pathname); }
    MINI.forEach((s) => closeSheet($(s)));
    if (!$('#reportSheet').classList.contains('open') && !$('#eventSheet').classList.contains('open')) scrim.classList.remove('on');
  }
  scrim.onclick = () => {
    if ($('#reportSheet').classList.contains('open')) closeForm('report');
    else if ($('#eventSheet').classList.contains('open')) closeForm('event');
    else closeSheets();
  };

  function enableDrag(sheet, handleSel, onClose) {
    let y0 = null, dy = 0;
    sheet.addEventListener('touchstart', (e) => {
      const h = e.target.closest(handleSel); if (!h) return;
      if (e.target.closest('input, textarea, select, .tags, .r-grid')) return;
      const scroller = e.target.closest('.card, .r-body'); if (scroller && scroller.scrollTop > 0 && !e.target.closest('.grab, .r-head, .d-head')) return;
      y0 = e.touches[0].clientY; dy = 0; sheet.classList.add('dragging');
    }, { passive: true });
    sheet.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); if (dy > 4) sheet.style.transform = `translateY(${dy}px)`; }, { passive: true });
    sheet.addEventListener('touchend', () => { if (y0 == null) return; sheet.classList.remove('dragging'); y0 = null; if (dy > 110) onClose(); else sheet.style.transform = ''; });
  }

  /* ---------------- opportunity detail ---------------- */
  function primaryLabel(o) {
    if (st.completed[o.id]) return ['Completed', 'joined', I.check];
    if (st.joined[o.id]) return [o.cat === 'jobs' ? 'Application sent' : `Check in · +${o.xp} XP`, 'joined', I.check];
    const l = { study: 'Join Study Group', quest: 'Start Challenge', jobs: 'Apply Now', volunteer: 'Sign Up to Volunteer', events: 'I’m Going', youth: 'Join Program', sports: 'Join In', arts: 'I’m Going', outdoors: 'Join Activity', seniors: 'Join' }[o.cat] || 'Join';
    return [l, '', `<span class="play">${I.play}</span>`];
  }
  function openDetail(o, { fly = true } = {}) {
    MINI.forEach((s) => closeSheet($(s)));
    const c = catOf(o.cat); const live = isLive(o);
    const [lbl, cls, ic] = primaryLabel(o);
    const creator = creatorOf(o);
    const going = goingAvatars(o);
    const sh = $('#detailSheet');
    sh.innerHTML = `
      <div class="card">
        <div class="grab"></div>
        <div class="d-head">
          <div class="d-type"><img src="${IC(c.id === 'quest' ? 'target' : o.icon)}" alt="">${esc(c.word || c.label || 'Event')}</div>
          <div class="d-going">${going.length ? stackHTML(going, 0) : ''}<span class="pill">${o.going > 3 ? '+' + (o.going - 3) : o.going ? o.going + ' going' : 'New'}</span></div>
        </div>
        <h2 class="d-title">${esc(o.title)}</h2>
        <div class="d-rewards">
          <span><i class="coin-ic">${I.star}</i>+${o.xp} XP</span>
          <span><i class="coin-ic">G</i>+${o.gold} Gold</span>
        </div>
        <div class="d-meta">
          <div>${I.clock}${live && !o.anytime ? '<span class="live">● Live now</span> · ' : ''}${esc(whenText(o))}</div>
          <div>${I.pin}${esc(o.place)} · ${fmtDist(dist(me, o))} away</div>
          ${o.pay ? `<div>${I.money}${esc(o.pay)}</div>` : ''}
          ${o.cost ? `<div>${I.money}${esc(o.cost)}</div>` : ''}
        </div>
        ${o.community ? `<div class="comm-badge"><img src="/assets/favicon.png" alt="">Community event · Approved by City of Richmond</div>` : ''}
        <p class="d-desc">${esc(o.desc)}</p>
        <button class="btn green block ${cls}" id="dPrimary">${ic}${esc(lbl)}</button>
        <div class="d-row2">
          <button class="btn ghost" id="dDir">${I.nav}Directions</button>
          <button class="btn ghost" id="dShare">${I.share}Share</button>
        </div>
      </div>
      <div class="d-foot">
        <img class="av" src="${creator.av}" alt="">
        <div class="who"><small>${o.community ? 'Organized by' : 'Created by'}</small><b>${esc(creator.name)}</b></div>
        <button class="add" id="dAdd" aria-label="Add friend">${I.userplus}</button>
      </div>`;
    openSheet(sh); document.body.classList.add('detail-open');
    history.replaceState(null, '', '#opp=' + o.id);
    if (fly) map.easeTo({ center: [o.lng, o.lat], zoom: Math.max(map.getZoom(), 15.4), padding: { top: 60, bottom: window.innerHeight * 0.66, left: 0, right: 0 }, duration: 900 });
    $('#dPrimary').onclick = () => onPrimary(o);
    $('#dDir').onclick = () => { const q = `${o.lat},${o.lng}`; window.open(isIOS ? `https://maps.apple.com/?daddr=${q}&q=${encodeURIComponent(o.place)}` : `https://www.google.com/maps/dir/?api=1&destination=${q}`, '_blank'); };
    $('#dShare').onclick = () => share(o.title, `${o.title} — ${o.place}, Richmond. ${whenText(o)}`, location.origin + '/#opp=' + o.id);
    $('#dAdd').onclick = (e) => { e.currentTarget.innerHTML = I.check; e.currentTarget.style.color = 'var(--green)'; toast(`Friend request sent to ${creator.name}`); };
  }
  enableDrag($('#detailSheet'), '.card, .d-foot', closeSheets);

  function onPrimary(o) {
    if (st.completed[o.id]) { toast('You already completed this one 🎉'); return; }
    if (!st.joined[o.id]) {
      st.joined[o.id] = Date.now(); save();
      toast(o.cat === 'jobs' ? 'Application started — saved to your Quests' : o.cat === 'quest' ? 'Challenge started! Check in when you arrive.' : 'You’re in! Added to your Quests.');
    } else if (o.cat !== 'jobs') {
      const d = dist(me, o);
      if (me.real && d > 400) { toast(`Get within 400 m to check in (you’re ${fmtDist(d)} away)`); return; }
      st.completed[o.id] = Date.now(); delete st.joined[o.id]; st.xp += o.xp; st.gold += o.gold; save();
      toast(`Checked in! +${o.xp} XP · +${o.gold} Gold`);
    } else { toast('Application already sent'); return; }
    openDetail(o, { fly: false });
  }
  async function share(title, text, url) {
    try { if (navigator.share) { await navigator.share({ title, text, url }); return; } } catch { return; }
    try { await navigator.clipboard.writeText(`${text} ${url || ''}`.trim()); toast('Copied to clipboard'); } catch { toast('Sharing not available'); }
  }
  function openFromHash() {
    const m = location.hash.match(/opp=([\w-]+)/); if (!m) return;
    const o = RX.OPPS.find((x) => x.id === m[1]); if (o) setTimeout(() => openDetail(o), 1200);
  }

  /* ---------------- area safety sheet ---------------- */
  function areaCardHTML(a, big = true) {
    const types = SAFE.TYPES.map((t) => ({ t, n: a.byType[t] || 0 })).sort((x, y) => y.n - x.n);
    const max = Math.max(1, ...types.map((x) => x.n));
    const ch = a.prevTotal ? Math.round(((a.total - a.prevTotal) / a.prevTotal) * 100) : 0;
    return `<div class="area-top">
        <div class="ring" style="--p:${a.score};--c:${a.level.color}"><b>${a.score}</b></div>
        <div><h3>${esc(a.name)}</h3><span class="lvl-pill" style="background:${a.level.color}">${a.level.label}</span>
        <div class="trend ${ch > 0 ? 'up' : ch < 0 ? 'down' : ''}">${a.total} reports in the last 30 days${ch ? ` · ${ch > 0 ? '▲' : '▼'} ${Math.abs(ch)}%` : ''}</div></div>
      </div>
      ${big ? `<div>${types.map(({ t, n }) => { const ty = typeOf(t); return `<div class="tbar"><img src="${IC(ty.icon)}" alt=""><span class="nm">${esc(ty.label)}</span><span class="tr"><i style="width:${(n / max) * 100}%;background:${ty.color}"></i></span><span class="n">${n}</span></div>`; }).join('')}</div>` : ''}`;
  }
  const privacyHTML = `<div class="privacy">${I.lock}<span>Individual reports are private and only seen by City staff. Scores combine all reports in each area over the last 30 days. Area boundaries are approximate.</span></div>`;
  function openArea(id) {
    const a = areaById(id); if (!a) return;
    MINI.forEach((s) => closeSheet($(s)));
    const sh = $('#areaSheet');
    sh.innerHTML = `<div class="grab"></div>${areaCardHTML(a)}${privacyHTML}
      <button class="btn dark block" style="margin-top:14px" id="arReport">${I.plus}Report an issue in ${esc(a.name)}</button>`;
    openSheet(sh);
    $('#arReport').onclick = () => { closeSheets(); openReport(); };
  }
  enableDrag($('#areaSheet'), '.grab, .area-top', closeSheets);

  /* ---------------- my report detail ---------------- */
  function openMyReport(r) {
    const t = typeOf(r.type);
    const sh = $('#reportInfoSheet');
    const ans = Object.entries(r.answers || {}).filter(([, v]) => (Array.isArray(v) ? v.length : v));
    const qLabel = (k) => (t.questions.find((q) => q.id === k) || { q: k }).q;
    sh.innerHTML = `<div class="grab"></div>
      <div style="display:flex;gap:12px;align-items:center;margin-top:8px">
        <div class="item" style="padding:0;box-shadow:none;width:auto"><div class="ic"><img src="${IC(t.icon)}" alt=""></div></div>
        <div style="flex:1;min-width:0"><h3 style="margin:0">${esc(t.label)}</h3><div class="sub" style="margin:2px 0 0">${esc(r.addr)}</div></div>
        <span class="status ${esc(r.status)}">${esc(r.status)}</span>
      </div>
      ${r.statusNote ? `<div class="notice">City staff: ${esc(r.statusNote)}</div>` : ''}
      ${r.photo ? `<img src="${r.photo}" alt="" style="width:100%;border-radius:20px;margin-top:14px;max-height:240px;object-fit:cover">` : ''}
      <div class="review" style="margin-top:14px;background:#f6f6f4;box-shadow:none">
        <div class="row"><span class="k">Reference</span><span class="v">${esc(r.ref)}</span></div>
        <div class="row"><span class="k">Sent</span><span class="v">${ago(r.ts)}</span></div>
        <div class="row"><span class="k">When</span><span class="v">${esc(r.when)}</span></div>
        ${ans.map(([k, v]) => `<div class="row"><span class="k">${esc(qLabel(k))}</span><span class="v">${esc(Array.isArray(v) ? v.join(', ') : v)}</span></div>`).join('')}
        ${r.note ? `<div class="row"><span class="k">Description</span><span class="v">${esc(r.note)}</span></div>` : ''}
      </div>
      <div class="privacy">${I.lock}<span>Only you and City of Richmond staff can see this report.</span></div>`;
    openSheet(sh);
    map.easeTo({ center: [r.lng, r.lat], zoom: Math.max(map.getZoom(), 15.5), duration: 700 });
  }
  enableDrag($('#reportInfoSheet'), '.grab, h3, .sub', closeSheets);

  /* ---------------- "+" chooser ---------------- */
  $('#plusBtn').onclick = () => {
    closeSheets();
    const sh = $('#chooserSheet');
    sh.innerHTML = `<div class="grab"></div><h3>What would you like to do?</h3>
      <a class="sos" href="tel:911" style="margin-top:12px"><img src="${IC('sos')}" alt=""><div><b>Emergency?</b><small>Life in danger, crime in progress, fire or overdose</small></div><span class="call">Call 911</span></a>
      <button class="choice" id="chReport"><img src="${IC('warning')}" alt=""><div><b>Report an issue</b><small>Safety, drug use, needles, vandalism, roads and more. Sent privately to City staff.</small></div>${I.chev}</button>
      <button class="choice" id="chEvent"><img src="${IC('event')}" alt=""><div><b>Create an event</b><small>Submit your event for City of Richmond approval. Approved events appear on the map.</small></div>${I.chev}</button>`;
    openSheet(sh, { scrimOn: true });
    $('#chReport').onclick = () => { closeSheets(); openReport(); };
    $('#chEvent').onclick = () => { closeSheets(); openEventForm(); };
  };
  enableDrag($('#chooserSheet'), '.grab, h3', closeSheets);

  /* ---------------- shared: location card + map picking ---------------- */
  const newLoc = () => ({ lat: null, lng: null, addr: '', acc: null, approx: false, locating: false });
  async function locate(L, rerender) {
    L.locating = true; rerender();
    const p = await getPosition();
    if (p && inRichmond(p.lat, p.lng)) { me = { lat: p.lat, lng: p.lng, real: true }; Object.assign(L, { lat: p.lat, lng: p.lng, acc: p.acc, approx: false }); renderMarkers(); }
    else { const c = map.getCenter(); Object.assign(L, { lat: c.lat, lng: c.lng, acc: null, approx: true }); }
    L.addr = await reverseGeocode(L.lat, L.lng); L.locating = false; rerender();
  }
  function renderLocCard(box, L, rerender, sheet) {
    box.innerHTML = `
      <div class="loc"><div class="pin"><img src="${IC('pin')}" alt=""></div>
        <div class="a"><b>${L.locating ? 'Finding your location…' : esc(L.addr || 'No location yet')}</b>
        <small>${L.locating ? 'Using GPS' : L.lat == null ? 'Use one of the options below' : L.approx ? 'Approximate — tap “Pick on map” to adjust' : L.acc ? `Your location · ±${Math.round(L.acc)} m` : 'Selected location'}</small></div></div>
      <div class="loc-actions">
        <button type="button" data-a="gps">${I.gps}My location</button>
        <button type="button" data-a="map">${I.map}Pick on map</button>
        <button type="button" data-a="type">${I.keyboard}Type</button>
      </div>
      <input class="addr-input" placeholder="Street address or intersection" autocomplete="off">
      <div class="suggest"></div>`;
    $('[data-a="gps"]', box).onclick = () => locate(L, rerender);
    $('[data-a="map"]', box).onclick = () => startPick(L, sheet, rerender);
    const input = $('.addr-input', box), sug = $('.suggest', box);
    $('[data-a="type"]', box).onclick = () => { input.classList.add('show'); input.focus(); };
    let deb;
    input.oninput = () => {
      clearTimeout(deb); const q = input.value.trim(); if (q.length < 3) { sug.innerHTML = ''; return; }
      deb = setTimeout(async () => {
        const res = await searchAddress(q + ' Richmond BC');
        sug.innerHTML = res.length ? res.map((r, i) => `<button type="button" data-i="${i}">${esc(r.label)}</button>`).join('') : '<button type="button" disabled>No matches in Richmond — try “Pick on map”</button>';
        $$('button[data-i]', sug).forEach((b) => (b.onclick = () => { const r = res[+b.dataset.i]; Object.assign(L, { lat: r.lat, lng: r.lng, addr: r.label, acc: null, approx: false, locating: false }); rerender(); }));
      }, 350);
    };
  }
  let pickCtx = null, pickT;
  function startPick(L, sheet, after) {
    pickCtx = { L, sheet, after };
    sheet.classList.remove('open'); scrim.classList.remove('on');
    document.body.classList.add('picking'); $('#pickMode').classList.add('on');
    const c = L.lat != null ? [L.lng, L.lat] : map.getCenter().toArray();
    map.easeTo({ center: c, zoom: 17.2, pitch: 0, bearing: 0, padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 700 });
    $('#pickAddr').textContent = 'Move the map to the exact spot';
    map.on('moveend', onPickMove);
  }
  function onPickMove() { clearTimeout(pickT); pickT = setTimeout(async () => { const c = map.getCenter(); $('#pickAddr').textContent = 'Looking up address…'; $('#pickAddr').textContent = inRichmond(c.lat, c.lng) ? await reverseGeocode(c.lat, c.lng) : 'Outside Richmond — move the pin into Richmond'; }, 250); }
  function endPick() {
    map.off('moveend', onPickMove); document.body.classList.remove('picking'); $('#pickMode').classList.remove('on');
    map.easeTo({ pitch: st.tilt ? 54 : 0, bearing: st.tilt ? -18 : 0, zoom: 15.6, duration: 700 });
    if (pickCtx) { openSheet(pickCtx.sheet, { scrimOn: true }); pickCtx.after(); }
    pickCtx = null;
  }
  $('#pickCancel').onclick = endPick;
  $('#pickConfirm').onclick = async () => {
    const c = map.getCenter();
    if (!inRichmond(c.lat, c.lng)) { toast('Please choose a spot inside Richmond'); return; }
    const L = pickCtx.L; Object.assign(L, { lat: c.lat, lng: c.lng, acc: null, approx: false, locating: false });
    L.addr = await reverseGeocode(c.lat, c.lng); endPick();
  };

  function photoPicker(holder, getPhoto, setPhoto) {
    holder.innerHTML = `<div class="photo">
        <label><input type="file" accept="image/*" capture="environment"><img src="${IC('camera')}" alt="">Take photo</label>
        <label><input type="file" accept="image/*">${I.image}Library</label>
        <div class="photo-prev ${getPhoto() ? 'show' : ''}">${getPhoto() ? `<img src="${getPhoto()}" alt=""><button type="button">×</button>` : ''}</div></div>`;
    const prev = $('.photo-prev', holder);
    const bindX = () => { const x = $('.photo-prev button', holder); if (x) x.onclick = () => { setPhoto(null); prev.classList.remove('show'); prev.innerHTML = ''; }; };
    $$('input', holder).forEach((inp) => (inp.onchange = (e) => {
      const f = e.target.files[0]; if (!f) return;
      const img = new Image(), url = URL.createObjectURL(f);
      img.onload = () => {
        const sc = Math.min(1, 1024 / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = img.width * sc; c.height = img.height * sc;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        setPhoto(c.toDataURL('image/jpeg', 0.72)); URL.revokeObjectURL(url);
        prev.innerHTML = `<img src="${getPhoto()}" alt=""><button type="button">×</button>`; prev.classList.add('show'); bindX(); toast('Photo attached');
      };
      img.src = url;
    }));
    bindX();
  }
  const chipsHTML = (opts, sel, multi, color) => opts.map((o) => `<button type="button" class="tag ${(multi ? (sel || []).includes(o) : sel === o) ? 'sel' : ''}" style="--c:${color || 'var(--green)'}" data-v="${esc(o)}">${esc(o)}</button>`).join('');
  function bindChips(box, multi, get, set, after) {
    $$('.tag', box).forEach((b) => (b.onclick = () => {
      const v = b.dataset.v;
      if (multi) { const cur = get() || []; set(cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]); }
      else set(get() === v ? null : v);
      $$('.tag', box).forEach((x) => x.classList.toggle('sel', multi ? (get() || []).includes(x.dataset.v) : get() === x.dataset.v));
      after && after();
    }));
  }

  /* ---------------- report flow: type → details → review → sent ---------------- */
  let R = null;
  function openReport() {
    switchTab('explore', true); closeSheets();
    R = { step: 'type', type: null, when: null, answers: {}, loc: newLoc(), note: '', photo: null, anon: st.anon, name: st.name, phone: '', sending: false, error: '' };
    renderReport();
    openSheet($('#reportSheet'), { scrimOn: true }); document.body.classList.add('report-open');
  }
  function closeForm(which) {
    const sh = which === 'report' ? $('#reportSheet') : $('#eventSheet');
    closeSheet(sh); scrim.classList.remove('on'); document.body.classList.remove('report-open');
    if (which === 'report') R = null; else E = null;
  }
  enableDrag($('#reportSheet'), '.r-head', () => closeForm('report'));

  const stepsHTML = (n, of) => `<div class="steps">${Array.from({ length: of }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>`;
  function headHTML(title, back) {
    return `<div class="grab"></div><div class="r-head"><div class="ttl">${back ? `<button class="back" data-back aria-label="Back">${I.back}</button>` : ''}<h2>${esc(title)}</h2></div><button class="x" data-close aria-label="Close">${I.x}</button></div>`;
  }
  function reportMissing() {
    const m = [];
    if (!R.when) m.push('when it happened');
    for (const q of typeOf(R.type).questions) { const v = R.answers[q.id]; if (q.required && (q.multi ? !(v && v.length) : !v)) m.push(q.q.replace(/\?$/, '').toLowerCase()); }
    if (R.loc.lat == null || R.loc.locating) m.push('location');
    if (R.type === 'other' && R.note.trim().length < 10) m.push('a short description');
    if (!R.anon && R.name.trim().length < 2) m.push('your name');
    return m;
  }
  function urgentWarning() {
    const a = R.answers;
    if (R.type === 'overdose' && (a.awake === 'No' || a.awake === 'Not sure'))
      return '<b>If someone is not responding, call 911 now.</b> Stay with them, give naloxone if you have it, and follow the dispatcher’s instructions. <a href="tel:911">Call 911 →</a>';
    if (R.type === 'overdose') return 'If anyone is unresponsive, not breathing or turning blue, <a href="tel:911">call 911</a> immediately. For substance use support call HealthLink BC at <a href="tel:811">811</a>.';
    if ((R.type === 'suspicious' && a.now === 'Yes, right now') || (R.type === 'animal' && a.danger === 'Yes'))
      return 'If someone is in danger or a crime is happening right now, <a href="tel:911">call 911</a>. For non-urgent police matters call Richmond RCMP at <a href="tel:6042781212">604-278-1212</a>.';
    return '';
  }
  function renderReport() {
    const sh = $('#reportSheet');
    if (R.step === 'type') {
      sh.innerHTML = `${headHTML('Report an issue')}
        <div class="r-body">
          <a class="sos" href="tel:911"><img src="${IC('sos')}" alt=""><div><b>Emergency?</b><small>Life in danger, crime in progress, fire or overdose</small></div><span class="call">Call 911</span></a>
          <div class="r-label">What type of issue is it?</div>
          <div class="r-grid">${RX.REPORT_TYPES.map((t) => `<button class="r-type" data-t="${t.id}" style="--c:${t.color}"><img src="${IC(t.icon)}" alt="">${esc(t.label)}</button>`).join('')}</div>
          <div class="privacy" style="margin:16px 6px 0">${I.lock}<span>Reports are sent privately to City of Richmond staff. Other people never see your report — it only adds to the area’s safety score.</span></div>
        </div>`;
      $$('.r-type', sh).forEach((b) => (b.onclick = () => {
        if (R.type !== b.dataset.t) { R.answers = {}; }
        R.type = b.dataset.t; R.step = 'details'; renderReport();
        if (R.loc.lat == null && !R.loc.locating) locate(R.loc, () => R && R.step === 'details' && renderReportLoc());
      }));
    } else if (R.step === 'details') {
      const t = typeOf(R.type);
      sh.innerHTML = `${headHTML('Details', true)}${stepsHTML(2, 3)}
        <div class="r-body">
          <span class="type-chip" style="margin-top:6px"><img src="${IC(t.icon)}" alt="">${esc(t.label)}</span>
          <div class="warn" id="rWarn"></div>
          <div class="q"><div class="q-l">When did this happen?<span class="req">*</span></div><div class="tags" data-q="__when">${chipsHTML(RX.WHEN, R.when, false, t.color)}</div></div>
          ${t.questions.map((q) => `<div class="q"><div class="q-l">${esc(q.q)}${q.required ? '<span class="req">*</span>' : '<span class="opt">optional</span>'}${q.multi ? '<span class="opt">· pick all that apply</span>' : ''}</div><div class="tags" data-q="${q.id}">${chipsHTML(q.opts, R.answers[q.id], q.multi, t.color)}</div></div>`).join('')}
          <div class="q"><div class="q-l">Where?<span class="req">*</span></div><div class="r-card" id="rLoc"></div></div>
          <div class="q"><div class="q-l">Describe what you saw${R.type === 'other' ? '<span class="req">*</span>' : '<span class="opt">optional</span>'}</div>
            <textarea class="note" id="rNote" maxlength="1000" placeholder="${R.type === 'other' ? 'What is the issue? (at least 10 characters)' : 'Anything that helps staff find or fix it'}">${esc(R.note)}</textarea></div>
          <div class="q"><div class="q-l">Photo<span class="opt">optional</span></div><div id="rPhoto"></div></div>
          <div class="q"><div class="q-l">Your contact details</div>
            <div class="box"><div class="row"><span class="l">Report anonymously</span><label class="switch"><input type="checkbox" id="rAnon" ${R.anon ? 'checked' : ''}><span></span></label></div></div>
            <div id="rContact" style="display:${R.anon ? 'none' : 'block'};margin-top:10px">
              <input class="field" id="rName" placeholder="Your name *" value="${esc(R.name)}" maxlength="80" autocomplete="name">
              <input class="field" id="rPhone" placeholder="Phone (optional, if staff need to follow up)" value="${esc(R.phone)}" maxlength="30" inputmode="tel" autocomplete="tel" style="margin-top:8px">
            </div></div>
        </div>
        <div class="r-submit"><button class="btn dark block" id="rNext">Review report</button><div class="missing" id="rMissing"></div></div>`;
      bindChips($('[data-q="__when"]', sh), false, () => R.when, (v) => (R.when = v), updateReportCTA);
      for (const q of t.questions) bindChips($(`[data-q="${q.id}"]`, sh), q.multi, () => R.answers[q.id], (v) => (R.answers[q.id] = v), () => { renderWarn(); updateReportCTA(); });
      $('#rNote').oninput = (e) => { R.note = e.target.value; updateReportCTA(); };
      $('#rAnon').onchange = (e) => { R.anon = e.target.checked; st.anon = R.anon; save(); $('#rContact').style.display = R.anon ? 'none' : 'block'; updateReportCTA(); };
      $('#rName').oninput = (e) => { R.name = e.target.value; updateReportCTA(); };
      $('#rPhone').oninput = (e) => (R.phone = e.target.value);
      photoPicker($('#rPhoto'), () => R.photo, (p) => (R.photo = p));
      $('#rNext').onclick = () => { if (reportMissing().length) { $('#rMissing').textContent = 'Still needed: ' + reportMissing().join(', '); return; } R.step = 'review'; R.error = ''; renderReport(); };
      renderReportLoc(); renderWarn(); updateReportCTA();
    } else if (R.step === 'review') {
      const t = typeOf(R.type);
      const rows = [['Type', t.label], ['When', R.when], ...t.questions.filter((q) => (q.multi ? (R.answers[q.id] || []).length : R.answers[q.id])).map((q) => [q.q, q.multi ? R.answers[q.id].join(', ') : R.answers[q.id]]), ['Location', R.loc.addr], ['Description', R.note.trim() || '—'], ['Contact', R.anon ? 'Anonymous' : [R.name, R.phone].filter(Boolean).join(' · ')]];
      sh.innerHTML = `${headHTML('Review & send', true)}${stepsHTML(3, 3)}
        <div class="r-body">
          <div class="review">${rows.map(([k, v]) => `<div class="row"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`).join('')}
            ${R.photo ? `<img class="ph" src="${R.photo}" alt="">` : ''}</div>
          <div class="notice">${I.lock.replace('class="i"', 'class="i" style="display:inline;width:15px;height:15px;vertical-align:-2px"')} This report goes privately to City of Richmond staff. Other users can’t see it — it only counts toward ${esc((SAFE.areaAt(R.loc.lat, R.loc.lng) || { name: 'the area' }).name)}’s safety score.</div>
          <div class="notice" style="background:#fff1f2;color:#9f1239">Reports are not monitored 24/7. In an emergency always call <a href="tel:911" style="color:#e11d48;font-weight:800">911</a>.</div>
          <div class="err ${R.error ? 'show' : ''}">${esc(R.error)}</div>
        </div>
        <div class="r-submit"><button class="btn red block" id="rSend" ${R.sending ? 'disabled' : ''}>${R.sending ? 'Sending…' : 'Submit report'}</button></div>`;
      $('#rSend').onclick = submitReport;
    } else if (R.step === 'done') {
      const r = R.done, t = typeOf(r.type);
      sh.innerHTML = `${headHTML('')}
        <div class="r-body"><div class="done">
          <div class="big">${I.check}</div><h3>Report submitted</h3>
          <p>${esc(t.label)} at <b>${esc(r.addr)}</b> was sent to City of Richmond staff.</p>
          <div class="ref">${esc(r.ref)}</div>
          <p class="xp">+10 XP · Community Guardian</p>
          <p style="font-size:13.5px;color:var(--muted);margin-top:14px">Track its status in Activity → My Reports. For urgent non-emergency police matters call Richmond RCMP at <a href="tel:6042781212" class="num">604-278-1212</a>.</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;padding:0 6px">
          <button class="btn green block" id="dnAct">View my reports</button>
          <button class="btn ghost block" data-close>Done</button>
        </div></div>`;
      $('#dnAct').onclick = () => { closeForm('report'); switchTab('activity', false, 'mine'); };
    }
    $$('[data-close]', sh).forEach((b) => (b.onclick = () => closeForm('report')));
    const back = $('[data-back]', sh); if (back) back.onclick = () => { R.step = R.step === 'review' ? 'details' : 'type'; renderReport(); };
  }
  function renderReportLoc() { const box = $('#rLoc'); if (box && R) renderLocCard(box, R.loc, () => { if (R && R.step === 'details') { renderReportLoc(); updateReportCTA(); } }, $('#reportSheet')); }
  function renderWarn() { const w = $('#rWarn'); if (!w) return; const h = urgentWarning(); w.innerHTML = h; w.classList.toggle('show', !!h); }
  function updateReportCTA() { const m = reportMissing(); const b = $('#rNext'); if (!b) return; b.classList.toggle('green', !m.length); b.classList.toggle('dark', !!m.length); $('#rMissing').textContent = m.length ? `Still needed: ${m.join(', ')}` : ''; }
  async function submitReport() {
    if (R.sending) return;
    R.sending = true; R.error = ''; renderReport();
    const payload = { type: R.type, when: R.when, answers: R.answers, lat: R.loc.lat, lng: R.loc.lng, addr: R.loc.addr, note: R.note.trim(), photo: R.photo, anon: R.anon, name: R.anon ? '' : R.name.trim(), phone: R.anon ? '' : R.phone.trim() };
    try {
      const res = await api('reports', { method: 'POST', body: payload, timeout: 30000 });
      const rec = { id: res.id, ref: res.ref, type: R.type, when: R.when, answers: R.answers, note: payload.note, lat: R.loc.lat, lng: R.loc.lng, addr: R.loc.addr, photo: R.photo, ts: res.ts, status: res.status, statusNote: '', updatedAt: res.ts };
      st.myReports.unshift(rec); st.xp += 10; save();
      R.sending = false; R.done = rec; R.step = 'done'; renderReport(); updateBadge(); loadSafety();
    } catch (e) { R.sending = false; R.error = e.message; renderReport(); }
  }

  /* ---------------- event request flow: form → review → sent for approval ---------------- */
  let E = null;
  function openEventForm() {
    switchTab('explore', true); closeSheets();
    E = { step: 'form', title: '', cat: null, date: '', start: '', end: '', loc: newLoc(), place: '', desc: '', organizer: st.name || '', contact: '', costType: 'Free', cost: '', expected: null, agree: false, sending: false, error: '' };
    renderEvent();
    openSheet($('#eventSheet'), { scrimOn: true }); document.body.classList.add('report-open');
  }
  enableDrag($('#eventSheet'), '.r-head', () => closeForm('event'));
  function eventMissing() {
    const m = [];
    if (E.title.trim().length < 4) m.push('event name');
    if (!E.cat) m.push('category');
    if (!E.date || E.date < todayISO()) m.push('date');
    if (!E.start || !E.end) m.push('start and end time'); else if (E.end <= E.start) m.push('an end time after the start');
    if (E.loc.lat == null || E.loc.locating) m.push('location');
    if (E.place.trim().length < 3) m.push('venue name');
    if (E.desc.trim().length < 20) m.push('description (20+ characters)');
    if (!E.expected) m.push('expected attendance');
    if (E.organizer.trim().length < 2) m.push('organizer');
    if (E.contact.trim().length < 5) m.push('contact');
    if (!E.agree) m.push('confirmation');
    return m;
  }
  function renderEvent() {
    const sh = $('#eventSheet');
    if (E.step === 'form') {
      const max = new Date(Date.now() + 365 * 86400000).toISOString().slice(0, 10);
      sh.innerHTML = `${headHTML('Create an event')}${stepsHTML(1, 2)}
        <div class="r-body">
          <div class="notice" style="margin-top:4px">Events aren’t published right away. Your request goes to the City of Richmond’s events team for review, and approved events appear on the map for everyone.</div>
          <div class="q"><div class="q-l">Event name<span class="req">*</span></div><input class="field" id="eTitle" maxlength="80" placeholder="e.g. Steveston Community Picnic" value="${esc(E.title)}"></div>
          <div class="q"><div class="q-l">Category<span class="req">*</span></div><div class="tags" id="eCat">${RX.EVENT_CATS.map((c) => { const cc = catOf(c); return `<button type="button" class="tag ${E.cat === c ? 'sel' : ''}" data-v="${c}">${esc(c === 'events' ? 'Community event' : cc.word || cc.label)}</button>`; }).join('')}</div></div>
          <div class="q"><div class="q-l">Date<span class="req">*</span></div><input class="field" id="eDate" type="date" min="${todayISO()}" max="${max}" value="${esc(E.date)}"></div>
          <div class="q row2"><div><div class="q-l">Starts<span class="req">*</span></div><input class="field" id="eStart" type="time" value="${esc(E.start)}"></div><div><div class="q-l">Ends<span class="req">*</span></div><input class="field" id="eEnd" type="time" value="${esc(E.end)}"></div></div>
          <div class="q"><div class="q-l">Location in Richmond<span class="req">*</span></div><div class="r-card" id="eLoc"></div></div>
          <div class="q"><div class="q-l">Venue / place name<span class="req">*</span></div><input class="field" id="ePlace" maxlength="80" placeholder="e.g. Minoru Park — north field" value="${esc(E.place)}"></div>
          <div class="q"><div class="q-l">Description<span class="req">*</span></div><textarea class="note" id="eDesc" maxlength="1500" placeholder="What’s happening, who it’s for, what to bring…">${esc(E.desc)}</textarea></div>
          <div class="q"><div class="q-l">Cost</div><div class="tags" id="eCost">${chipsHTML(['Free', 'Paid'], E.costType)}</div>
            <input class="field" id="eCostTxt" placeholder="Price, e.g. $10 per person" maxlength="40" value="${esc(E.cost)}" style="margin-top:8px;display:${E.costType === 'Paid' ? 'block' : 'none'}"></div>
          <div class="q"><div class="q-l">Expected attendance<span class="req">*</span></div><div class="tags" id="eSize">${chipsHTML(RX.EVENT_SIZES, E.expected)}</div></div>
          <div class="q"><div class="q-l">Organizer<span class="req">*</span></div><input class="field" id="eOrg" maxlength="80" placeholder="Your name or organization" value="${esc(E.organizer)}"></div>
          <div class="q"><div class="q-l">Contact for City staff<span class="req">*</span></div><input class="field" id="eContact" maxlength="120" placeholder="Email or phone (not shown publicly)" value="${esc(E.contact)}"></div>
          <div class="q"><label class="check"><input type="checkbox" id="eAgree" ${E.agree ? 'checked' : ''}><span>I confirm the details are accurate and I’ll get any permits the City requires (e.g. park bookings, road closures, food or alcohol).</span></label></div>
        </div>
        <div class="r-submit"><button class="btn dark block" id="eNext">Review request</button><div class="missing" id="eMissing"></div></div>`;
      const bindIn = (id, k) => ($('#' + id).oninput = (e) => { E[k] = e.target.value; updateEventCTA(); });
      bindIn('eTitle', 'title'); bindIn('eDate', 'date'); bindIn('eStart', 'start'); bindIn('eEnd', 'end'); bindIn('ePlace', 'place'); bindIn('eDesc', 'desc'); bindIn('eOrg', 'organizer'); bindIn('eContact', 'contact'); bindIn('eCostTxt', 'cost');
      ['eDate', 'eStart', 'eEnd'].forEach((id) => ($('#' + id).onchange = $('#' + id).oninput));
      bindChips($('#eCat'), false, () => E.cat, (v) => (E.cat = v), updateEventCTA);
      bindChips($('#eSize'), false, () => E.expected, (v) => (E.expected = v), updateEventCTA);
      bindChips($('#eCost'), false, () => E.costType, (v) => { E.costType = v || 'Free'; $('#eCostTxt').style.display = E.costType === 'Paid' ? 'block' : 'none'; });
      $('#eAgree').onchange = (e) => { E.agree = e.target.checked; updateEventCTA(); };
      $('#eNext').onclick = () => { const m = eventMissing(); if (m.length) { $('#eMissing').textContent = 'Still needed: ' + m.join(', '); return; } E.step = 'review'; E.error = ''; renderEvent(); };
      renderEventLoc(); updateEventCTA();
    } else if (E.step === 'review') {
      const cc = catOf(E.cat);
      const rows = [['Event', E.title], ['Category', E.cat === 'events' ? 'Community event' : cc.word || cc.label], ['Date', fmtDate(E.date)], ['Time', `${fmtTime(E.start)} – ${fmtTime(E.end)}`], ['Venue', E.place], ['Address', E.loc.addr], ['Cost', E.costType === 'Paid' ? E.cost || 'Paid' : 'Free'], ['Expected', E.expected + ' people'], ['Organizer', E.organizer], ['Contact', E.contact + ' (staff only)']];
      sh.innerHTML = `${headHTML('Review request', true)}${stepsHTML(2, 2)}
        <div class="r-body">
          <div class="review">${rows.map(([k, v]) => `<div class="row"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`).join('')}</div>
          <div class="review" style="margin-top:10px;padding:14px 16px;font-size:14px;font-weight:500;line-height:1.5">${esc(E.desc)}</div>
          <div class="notice">Your event will be sent to the City of Richmond for review. It will <b>not</b> appear on the map until it’s approved. Staff may contact you if they need more information.</div>
          <div class="err ${E.error ? 'show' : ''}">${esc(E.error)}</div>
        </div>
        <div class="r-submit"><button class="btn green block" id="eSend" ${E.sending ? 'disabled' : ''}>${E.sending ? 'Sending…' : 'Send for approval'}</button></div>`;
      $('#eSend').onclick = submitEvent;
    } else if (E.step === 'done') {
      sh.innerHTML = `${headHTML('')}
        <div class="r-body"><div class="done">
          <div class="big">${I.check}</div><h3>Sent for review</h3>
          <p><b>${esc(E.title)}</b> was submitted to the City of Richmond.</p>
          <div class="ref"><span class="status pending">Pending review</span></div>
          <p style="font-size:13.5px;color:var(--muted);margin-top:8px">Once staff approve it, it shows up on the map for everyone. You’ll see updates in Activity, and your requests are listed under Quests.</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;padding:0 6px">
          <button class="btn green block" id="eMine">View my event requests</button>
          <button class="btn ghost block" data-close>Done</button>
        </div></div>`;
      $('#eMine').onclick = () => { closeForm('event'); switchTab('quests'); };
    }
    $$('[data-close]', sh).forEach((b) => (b.onclick = () => closeForm('event')));
    const back = $('[data-back]', sh); if (back) back.onclick = () => { E.step = 'form'; renderEvent(); };
  }
  function renderEventLoc() { const box = $('#eLoc'); if (box && E) renderLocCard(box, E.loc, () => { if (E && E.step === 'form') { renderEventLoc(); updateEventCTA(); } }, $('#eventSheet')); }
  function updateEventCTA() { const m = eventMissing(); const b = $('#eNext'); if (!b) return; b.classList.toggle('green', !m.length); b.classList.toggle('dark', !!m.length); $('#eMissing').textContent = m.length ? `Still needed: ${m.join(', ')}` : ''; }
  async function submitEvent() {
    if (E.sending) return;
    E.sending = true; E.error = ''; renderEvent();
    const body = { title: E.title.trim(), cat: E.cat, date: E.date, start: E.start, end: E.end, lat: E.loc.lat, lng: E.loc.lng, addr: E.loc.addr, place: E.place.trim(), desc: E.desc.trim(), organizer: E.organizer.trim(), contact: E.contact.trim(), cost: E.costType === 'Paid' ? E.cost.trim() || 'Paid' : 'Free', expected: E.expected, agree: E.agree };
    try {
      const res = await api('events', { method: 'POST', body });
      st.myEvents.unshift({ id: res.id, title: body.title, cat: body.cat, date: body.date, start: body.start, end: body.end, place: body.place, lat: body.lat, lng: body.lng, status: res.status, reviewNote: '', submittedAt: res.submittedAt, updatedAt: res.submittedAt });
      save(); E.sending = false; E.step = 'done'; renderEvent(); updateBadge();
    } catch (e) { E.sending = false; E.error = e.message; renderEvent(); }
  }

  /* ---------------- status updates from City staff ---------------- */
  async function refreshMine() {
    let changed = false;
    const rIds = st.myReports.map((r) => r.id).filter(Boolean).slice(0, 30);
    const eIds = st.myEvents.map((e) => e.id).slice(0, 30);
    try {
      if (rIds.length) for (const u of await api('reports?ids=' + rIds.join(','))) {
        const r = st.myReports.find((x) => x.id === u.id);
        if (r && u.updatedAt !== r.updatedAt) { Object.assign(r, { status: u.status, statusNote: u.statusNote, updatedAt: u.updatedAt }); changed = true; }
      }
      if (eIds.length) for (const u of await api('events?ids=' + eIds.join(','))) {
        const e = st.myEvents.find((x) => x.id === u.id);
        if (e && u.updatedAt !== e.updatedAt) { Object.assign(e, { status: u.status, reviewNote: u.reviewNote, updatedAt: u.updatedAt }); changed = true; }
      }
    } catch {}
    if (changed) { save(); updateBadge(); if (tab === 'activity') renderActivity(); if (tab === 'quests') renderQuests(); if (st.myEvents.some((e) => e.status === 'approved')) loadEvents(); }
  }

  /* ---------------- menu (filters & layers) ---------------- */
  $('#menuBtn').onclick = () => {
    const L = st.layers;
    const sw = (id, on) => `<label class="switch"><input type="checkbox" data-k="${id}" ${on ? 'checked' : ''}><span></span></label>`;
    $('#menuSheet').innerHTML = `<div class="grab"></div><h3>Map layers</h3><div class="sub">Choose what shows on the satellite map</div>
      <div class="row"><span class="l"><img src="${IC('target')}" alt="">Opportunities</span>${sw('opps', L.opps)}</div>
      <div class="row"><span class="l"><img src="${IC('police')}" alt="">Area safety scores</span>${sw('safety', L.safety)}</div>
      <div class="row"><span class="l"><img src="${IC('volunteer')}" alt="">Friends nearby</span>${sw('friends', L.friends)}</div>
      <div class="row"><span class="l"><img src="${IC('park')}" alt="">Quest zones</span>${sw('zones', L.zones)}</div>
      <div class="row"><span class="l"><img src="${IC('pin')}" alt="">Street names</span>${sw('labels', L.labels)}</div>
      <div class="row"><span class="l"><img src="${IC('city')}" alt="">3D tilted view</span>${sw('tilt', st.tilt)}</div>
      <button class="btn ghost block" style="margin-top:12px" id="mReset">Reset map view</button>`;
    $$('#menuSheet input').forEach((i) => (i.onchange = () => {
      const k = i.dataset.k;
      if (k === 'tilt') { st.tilt = i.checked; map.easeTo({ pitch: st.tilt ? 54 : 0, duration: 700 }); }
      else st.layers[k] = i.checked;
      save(); applyLayerVisibility(); renderMarkers(); renderChips();
    }));
    $('#mReset').onclick = () => { closeSheets(); setFilter('all'); map.flyTo({ center: [-123.1385, 49.1668], zoom: 14.6, pitch: st.tilt ? 54 : 0, bearing: st.tilt ? -18 : 0, duration: 1200 }); };
    closeSheets(); openSheet($('#menuSheet'), { scrimOn: true });
  };
  enableDrag($('#menuSheet'), '.grab, h3, .sub', closeSheets);

  /* ---------------- tabs & panels ---------------- */
  let tab = 'explore';
  $$('.tab').forEach((b) => (b.onclick = () => switchTab(b.dataset.tab)));
  function switchTab(t, silent, sub) {
    tab = t;
    $$('.tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === t));
    $$('.panel').forEach((p) => p.classList.remove('open'));
    document.body.classList.toggle('panel-open', t !== 'explore');
    document.body.classList.toggle('light-ui', t !== 'explore');
    if (t === 'explore') return;
    closeSheets();
    if (t === 'activity') { renderActivity(sub); refreshMine(); loadSafety(); }
    if (t === 'quests') { renderQuests(); refreshMine(); }
    if (t === 'profile') renderProfile();
    const p = $('#panel-' + t); p.classList.add('open'); p.scrollTop = 0;
  }
  const backToMap = (fn) => { switchTab('explore'); setTimeout(fn, 250); };

  /* notifications */
  const EV_STATUS = { pending: 'Pending review', approved: 'Approved', changes: 'Changes requested', declined: 'Declined' };
  function notifications() {
    const list = [], o = (id) => RX.OPPS.find((x) => x.id === id), f = st.firstRun;
    for (const r of st.myReports.slice(0, 6)) {
      const t = typeOf(r.type);
      list.push({ ts: r.ts, icon: IC(t.icon), text: `Your report <b>${esc(r.ref)}</b> was sent to City staff`, sub: r.addr, act: () => { switchTab('activity', false, 'mine'); } });
      if (r.updatedAt > r.ts) list.push({ ts: r.updatedAt, icon: IC(t.icon), text: `Your report <b>${esc(r.ref)}</b> is now <b>${esc(r.status.toLowerCase())}</b>`, sub: r.statusNote || r.addr, act: () => backToMap(() => openMyReport(r)) });
    }
    for (const e of st.myEvents.slice(0, 6)) {
      list.push({ ts: e.submittedAt, icon: IC('event'), text: `<b>${esc(e.title)}</b> was sent to the City for review`, sub: fmtDate(e.date), act: () => switchTab('quests') });
      if (e.status !== 'pending') {
        const txt = e.status === 'approved' ? `<b>${esc(e.title)}</b> was approved and is now on the map 🎉` : e.status === 'changes' ? `City staff asked for changes to <b>${esc(e.title)}</b>` : `<b>${esc(e.title)}</b> was not approved`;
        list.push({ ts: e.updatedAt, icon: IC(e.status === 'approved' ? 'trophy' : 'megaphone'), text: txt, sub: e.reviewNote || fmtDate(e.date), act: () => { const op = o('ev-' + e.id); if (op) backToMap(() => openDetail(op)); else switchTab('quests'); } });
      }
    }
    list.push({ ts: f - 12 * 60000, av: AV(0), text: '<b>Elizabeth</b> invited you to <b>Coffee Explorer</b>', sub: '23 explorers joined', act: () => backToMap(() => openDetail(o('coffee'))) });
    list.push({ ts: f - 50 * 60000, av: AV(1), text: '<b>Mei</b> and 12 others are on the <b>Dumpling Trail</b>', sub: 'Group check-ins earn bonus Gold', act: () => backToMap(() => openDetail(o('dumpling'))) });
    list.push({ ts: f - 3 * 3600000 + 60000, icon: IC('volunteer'), text: 'New volunteer shift: <b>Holiday Hamper Packing</b>', sub: 'Lansdowne Centre · 33 going', act: () => backToMap(() => openDetail(o('hampers'))) });
    list.push({ ts: f - 26 * 3600000, icon: IC('job'), text: 'Hiring: <b>Lifeguard / Swim Instructor</b> at Watermania', sub: '$24.10/hr', act: () => backToMap(() => openDetail(o('lifeguard'))) });
    Object.keys(st.completed).forEach((id) => { const x = o(id); if (x) list.push({ ts: st.completed[id], icon: IC('trophy'), text: `You completed <b>${esc(x.title)}</b>`, sub: `+${x.xp} XP · +${x.gold} Gold` }); });
    return list.sort((a, b) => b.ts - a.ts);
  }
  const unreadCount = () => notifications().filter((n) => n.ts > st.lastSeen).length;
  function updateBadge() { const n = Math.min(9, unreadCount()); const b = $('#actBadge'); b.textContent = n; b.classList.toggle('hide', n === 0); }
  function markRead() { st.lastSeen = Date.now(); save(); updateBadge(); }

  let actSeg = 'updates';
  function renderActivity(sub) {
    if (sub) actSeg = sub;
    const p = $('#panel-activity'); const notifs = notifications(); const unread = unreadCount(); const seen = st.lastSeen;
    let body = '';
    if (actSeg === 'updates') {
      body = `<div class="list">${notifs.map((n, i) => `<button class="item" data-n="${i}">${n.av ? `<img class="av-sm" src="${n.av}" alt="">` : `<div class="ic" style="width:40px;height:40px;border-radius:12px"><img src="${n.icon}" alt="" style="width:28px;height:28px"></div>`}<div class="tx"><span class="nt">${n.text}</span><small>${esc(n.sub || '')}${n.sub ? ' · ' : ''}${ago(n.ts)}</small></div>${n.ts > seen ? '<span class="unread"></span>' : ''}</button>`).join('')}</div>`;
    } else if (actSeg === 'mine') {
      body = `<button class="btn red block" id="aNew" style="margin-bottom:12px">${I.plus}Report an issue</button>
        <div class="list">${st.myReports.map((r) => { const t = typeOf(r.type); return `<button class="item" data-r="${esc(r.id)}"><div class="ic"><img src="${IC(t.icon)}" alt=""></div><div class="tx"><b>${esc(t.label)}</b><small>${esc(r.addr)}</small><small>${ago(r.ts)} · ${esc(r.ref)}</small>${r.statusNote ? `<small class="note-s">City: ${esc(r.statusNote)}</small>` : ''}</div><div class="rt"><span class="status ${esc(r.status)}">${esc(r.status)}</span></div></button>`; }).join('') || '<div class="empty">You haven’t sent any reports yet.<br>Reports are private — only you and City staff can see them.</div>'}</div>`;
    } else {
      const mine = SAFE.areaAt(me.lat, me.lng);
      const a = mine && areaById(mine.id);
      body = `${a ? `<div class="h-sec" style="margin-top:4px"><span>${me.real ? 'Your area' : 'Near you'}</span></div><button class="your-area" data-a="${a.id}" style="width:100%;text-align:left">${areaCardHTML(a, false)}</button>` : ''}
        <div class="h-sec"><span>All Richmond areas</span><span>Safety score</span></div>
        <div class="list">${safety.slice().sort((x, y) => y.score - x.score).map((x) => `<button class="arow" data-a="${x.id}"><span class="sc" style="background:${x.level.color}">${x.score}</span><span class="tx"><b>${esc(x.name)}</b><small>${x.level.label} · ${x.total} reports / 30 days</small></span><span class="mini-bar"><i style="width:${x.score}%;background:${x.level.color}"></i></span></button>`).join('')}</div>
        ${privacyHTML}`;
    }
    p.innerHTML = `<div class="p-title"><h1>Activity</h1><img class="logo" src="/assets/richmond-logo.png" alt="City of Richmond"></div>
      <div class="seg"><button data-s="updates" class="${actSeg === 'updates' ? 'on' : ''}">Updates${unread ? ` (${unread})` : ''}</button><button data-s="mine" class="${actSeg === 'mine' ? 'on' : ''}">My Reports</button><button data-s="safety" class="${actSeg === 'safety' ? 'on' : ''}">Area Safety</button></div>${body}`;
    $$('.seg button', p).forEach((b) => (b.onclick = () => { if (actSeg === 'updates') markRead(); renderActivity(b.dataset.s); }));
    $$('[data-n]', p).forEach((b) => (b.onclick = () => { const n = notifs[+b.dataset.n]; markRead(); n.act && n.act(); }));
    $$('[data-r]', p).forEach((b) => (b.onclick = () => { const r = st.myReports.find((x) => x.id === b.dataset.r); if (r) backToMap(() => openMyReport(r)); }));
    $$('[data-a]', p).forEach((b) => (b.onclick = () => { const id = b.dataset.a; backToMap(() => { setFilter('safety'); setTimeout(() => openArea(id), 950); }); }));
    const nb = $('#aNew', p); if (nb) nb.onclick = () => openReport();
    if (actSeg === 'updates') setTimeout(() => { if (tab === 'activity') markRead(); }, 2500);
  }

  let qFilter = 'all', qSearch = '';
  function renderQuests() {
    const p = $('#panel-quests');
    const cats = RX.CATS.filter((c) => c.id !== 'safety');
    p.innerHTML = `<div class="p-title"><h1>Quests</h1><img class="logo" src="/assets/richmond-logo.png" alt="City of Richmond"></div>
      <div class="search">${I.search}<input id="qS" placeholder="Search opportunities in Richmond" value="${esc(qSearch)}"></div>
      <button class="btn outline block" id="qCreate" style="height:50px;font-size:15px;margin-bottom:14px">${I.plus}Create an event · sent for City approval</button>
      <div class="chips-light">${cats.map((c) => `<button data-c="${c.id}" class="${qFilter === c.id ? 'on' : ''}">${c.label}</button>`).join('')}</div>
      <div id="qList"></div>`;
    $$('.chips-light button', p).forEach((b) => (b.onclick = () => { qFilter = b.dataset.c; $$('.chips-light button', p).forEach((x) => x.classList.toggle('on', x === b)); renderQList(); }));
    $('#qS').oninput = (e) => { qSearch = e.target.value; renderQList(); };
    $('#qCreate').onclick = () => openEventForm();
    renderQList();
  }
  function renderQList() {
    const q = qSearch.trim().toLowerCase();
    const items = RX.OPPS.filter((o) => (qFilter === 'all' || (qFilter === 'live' ? isLive(o) : o.cat === qFilter)) && (!q || (o.title + ' ' + o.place + ' ' + o.cat).toLowerCase().includes(q)));
    const item = (o) => `<button class="item" data-o="${o.id}"><div class="ic"><img src="${IC(o.icon)}" alt=""></div><div class="tx"><b>${esc(o.title)}</b><small>${esc(o.place)} · ${fmtDist(dist(me, o))}</small><small>${esc(o.pay ? o.pay + ' · ' : '')}${esc(whenText(o))}</small></div><div class="rt">${isLive(o) && !o.anytime ? '<span class="live-b">LIVE</span>' : ''}${st.completed[o.id] ? '<span class="xp-b">✓ Done</span>' : `<span class="xp-b">+${o.xp} XP</span>`}</div></button>`;
    const mine = items.filter((o) => st.joined[o.id] || st.completed[o.id]);
    const rest = items.filter((o) => !st.joined[o.id] && !st.completed[o.id]).sort((a, b) => sortKey(a) - sortKey(b) || dist(me, a) - dist(me, b));
    const reqs = st.myEvents.map((e) => `<button class="item" data-ev="${e.id}"><div class="ic"><img src="${IC(CAT_ICON[e.cat] || 'event')}" alt=""></div><div class="tx"><b>${esc(e.title)}</b><small>${esc(e.place)} · ${fmtDate(e.date)}</small><small>Submitted ${ago(e.submittedAt)}</small>${e.reviewNote ? `<small class="note-s">City: ${esc(e.reviewNote)}</small>` : ''}</div><div class="rt"><span class="status ${e.status}">${EV_STATUS[e.status] || e.status}</span></div></button>`).join('');
    $('#qList').innerHTML = (st.myEvents.length ? `<div class="h-sec"><span>My event requests</span><span>${st.myEvents.length}</span></div><div class="list">${reqs}</div>` : '') +
      (mine.length ? `<div class="h-sec"><span>Your quests</span><span>${mine.length}</span></div><div class="list">${mine.map(item).join('')}</div>` : '') +
      `<div class="h-sec"><span>Happening in Richmond</span><span>${rest.length}</span></div><div class="list">${rest.map(item).join('') || '<div class="empty">Nothing matches — try another filter</div>'}</div>`;
    $$('#qList [data-o]').forEach((b) => (b.onclick = () => { const o = RX.OPPS.find((x) => x.id === b.dataset.o); backToMap(() => openDetail(o)); }));
    $$('#qList [data-ev]').forEach((b) => (b.onclick = () => {
      const e = st.myEvents.find((x) => x.id === b.dataset.ev);
      const op = RX.OPPS.find((x) => x.id === 'ev-' + e.id);
      if (e.status === 'approved' && op) backToMap(() => openDetail(op));
      else toast(e.status === 'pending' ? 'Waiting for City review — it’s not on the map yet' : e.status === 'changes' ? 'City staff asked for changes — submit an updated request' : 'This request was not approved');
    }));
  }

  function renderProfile() {
    const p = $('#panel-profile');
    const lvl = Math.floor(st.xp / 500) + 1, into = st.xp % 500;
    const nDone = Object.keys(st.completed).length, nRep = st.myReports.length;
    const has = (cat) => Object.keys(st.completed).some((id) => RX.OPPS.find((o) => o.id === id)?.cat === cat);
    const badges = [
      ['target', 'Explorer', nDone >= 1], ['library', 'Bookworm', !!st.completed.libpass], ['police', 'Community Guardian', nRep >= 1],
      ['event', 'Event Host', st.myEvents.some((e) => e.status === 'approved')], ['volunteer', 'Volunteer', has('volunteer')], ['coffee', 'Coffee Critic', !!st.completed.coffee],
      ['food', 'Dumpling Pro', !!st.completed.dumpling], ['boat', 'Village Historian', !!st.completed.heritage], ['trophy', 'Level 5', lvl >= 5]
    ];
    const installHint = isIOS ? 'In Safari tap Share → “Add to Home Screen”' : 'Open your browser menu → “Install app” / “Add to Home screen”';
    p.innerHTML = `<div class="p-title"><h1>Profile</h1><img class="logo" src="/assets/richmond-logo.png" alt="City of Richmond"></div>
      <div class="profile-card">
        <div class="hex-av"><img src="${AV(st.avatar)}" alt=""></div>
        <input class="name-input" id="pName" value="${esc(st.name)}" aria-label="Your name">
        <div class="lvl">Level ${lvl} · Richmond Explorer</div>
        <div class="bar"><i style="width:${(into / 500) * 100}%"></i></div>
        <div class="bar-l"><span>${st.xp} XP</span><span>${500 - into} XP to level ${lvl + 1}</span></div>
      </div>
      <div class="stats"><div class="stat"><b>${nDone}</b><small>Completed</small></div><div class="stat"><b>${nRep}</b><small>Reports</small></div><div class="stat"><b>${st.myEvents.length}</b><small>Events</small></div></div>
      <div class="h-sec"><span>Badges</span><span>${badges.filter((b) => b[2]).length}/${badges.length}</span></div>
      <div class="badges">${badges.map(([ic, n, on]) => `<div class="bdg ${on ? '' : 'locked'}"><img src="${IC(ic)}" alt="">${n}</div>`).join('')}</div>
      <div class="h-sec"><span>Settings</span></div>
      <div class="box">
        <div class="row"><span class="l">Report anonymously by default</span><label class="switch"><input type="checkbox" id="pAnon" ${st.anon ? 'checked' : ''}><span></span></label></div>
        <div class="row"><span class="l">3D tilted map</span><label class="switch"><input type="checkbox" id="pTilt" ${st.tilt ? 'checked' : ''}><span></span></label></div>
        <div class="row"><span class="l">Show friends on map</span><label class="switch"><input type="checkbox" id="pFriends" ${st.layers.friends ? 'checked' : ''}><span></span></label></div>
      </div>
      <div class="h-sec"><span>Add to your phone</span></div>
      <div class="box"><div class="row"><span class="l"><img src="/assets/apple-touch-icon.png" alt="" style="border-radius:7px">${installHint}</span></div></div>
      <div class="h-sec"><span>Important numbers</span></div>
      <div class="box">${RX.CONTACTS.map((c) => `<a class="row" href="tel:${c.num.replace(/\D/g, '')}"><span class="l"><img src="${IC(c.icon)}" alt="">${esc(c.label)}</span><span class="num" ${c.urgent ? 'style="color:var(--red)"' : ''}>${c.num}</span></a>`).join('')}</div>
      <div class="about"><img src="/assets/richmond-logo.png" alt="City of Richmond">Richmond Explore is a community prototype for Richmond, BC. Reports go privately to City staff and are never shown to other users — the map only shows neighbourhood safety scores. Community events are published only after City review. Built-in listings and people are sample data placed at real Richmond locations (places © OpenStreetMap contributors). In an emergency always call 911.<br><br><a href="/staff" style="color:var(--muted);font-weight:700">City staff portal →</a><br><br><button class="btn ghost" id="pReset">${I.trash}Reset app data</button></div>`;
    $('#pName').onchange = (e) => { st.name = e.target.value.trim() || 'Explorer'; save(); };
    $('#pAnon').onchange = (e) => { st.anon = e.target.checked; save(); };
    $('#pTilt').onchange = (e) => { st.tilt = e.target.checked; save(); map.easeTo({ pitch: st.tilt ? 54 : 0, duration: 0 }); };
    $('#pFriends').onchange = (e) => { st.layers.friends = e.target.checked; save(); renderMarkers(); };
    $('#pReset').onclick = () => { if (confirm('Reset your progress on this device? Reports and event requests already sent stay with the City.')) { localStorage.removeItem(KEY); localStorage.removeItem('rx-state-v1'); location.reload(); } };
  }

  /* ---------------- iOS home-screen viewport fix ---------------- */
  function fixViewport() {
    const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
    let dead = 0;
    if (standalone && isIOS) {
      const probe = document.createElement('div');
      probe.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;pointer-events:none;visibility:hidden';
      document.body.appendChild(probe);
      const fixedBottom = probe.getBoundingClientRect().bottom;
      probe.remove();
      const portrait = innerHeight > innerWidth;
      const screenH = portrait ? Math.max(screen.height, screen.width) : Math.min(screen.height, screen.width);
      const gap = screenH - fixedBottom;
      dead = gap > 4 && gap < 90 ? Math.round(gap) : 0;
    }
    document.documentElement.style.setProperty('--dead', dead + 'px');
    map.resize();
  }
  fixViewport();
  addEventListener('resize', () => setTimeout(fixViewport, 100));
  addEventListener('orientationchange', () => setTimeout(fixViewport, 300));

  /* ---------------- boot ---------------- */
  normalizeOpps();
  renderChips(); updateBadge();
  loadSafety(); loadEvents(); refreshMine();
  setInterval(() => { normalizeOpps(); renderChips(); updateBadge(); }, 60000);
  setInterval(refreshMine, 5 * 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { refreshMine(); loadEvents(); } });
  window.addEventListener('hashchange', openFromHash);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/sw.js').catch(() => {});
})();
