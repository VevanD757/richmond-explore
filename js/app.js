/* Richmond Explore — app logic */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IC = (n) => `/assets/icons/${n}.png`;
  const AV = (i) => `/assets/avatars/${RX.PEOPLE[i % RX.PEOPLE.length].av}.jpg`;
  const SAFE = window.RX_SAFETY;
  const I18N = window.RX_I18N || { langs: [{ id: 'en', label: 'English', short: 'EN' }], dict: {} };
  const DEFAULT_CENTER = { lat: 49.1632, lng: -123.1352 };
  const BOUNDS = { s: 49.08, n: 49.24, w: -123.26, e: -122.94 };
  const inRichmond = (lat, lng) => lat > BOUNDS.s && lat < BOUNDS.n && lng > BOUNDS.w && lng < BOUNDS.e;
  const CAT_ICON = { events: 'event', study: 'library', volunteer: 'volunteer', youth: 'learn', sports: 'sports', arts: 'arts', outdoors: 'park', seniors: 'heart', quest: 'target', jobs: 'job' };
  RX.PLACES = RX.PLACES || [];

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
    shield: S('<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'),
    globe: S('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>'),
    speak: S('<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/><path d="M8.5 10h7M8.5 13.5h4.5"/>')
  };
  $$('.ti').forEach((e) => (e.innerHTML = I[e.dataset.i] || ''));
  $('#menuBtn').innerHTML = I.dots;
  $('#locateBtn').innerHTML = I.locate;

  /* ---------------- state ---------------- */
  const KEY = 'rx-state-v2';
  const defaults = {
    name: 'Alex', avatar: 13, xp: 1240, gold: 380, lang: null,
    joined: { dumpling: Date.now() - 86400000 }, completed: { libpass: Date.now() - 3 * 86400000 },
    myReports: [], myEvents: [], anon: true, tilt: true, firstRun: Date.now(), lastSeen: null,
    layers: { opps: true, safety: false, friends: true, zones: true, labels: false, zhPlaces: false }
  };
  let st;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved) st = Object.assign({}, defaults, saved);
    else {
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

  /* ---------------- language ---------------- */
  function detectLang() {
    for (const l of navigator.languages || [navigator.language || 'en']) {
      const x = l.toLowerCase();
      if (/^zh-(tw|hk|mo|hant)/.test(x)) return 'zh-Hant';
      if (x.startsWith('zh')) return 'zh-Hans';
      if (x.startsWith('pa')) return 'pa';
      if (x.startsWith('tl') || x.startsWith('fil')) return 'tl';
      if (x.startsWith('en')) return 'en';
    }
    return 'en';
  }
  if (!st.lang || !I18N.langs.some((l) => l.id === st.lang)) st.lang = detectLang();
  save();
  let LANG = st.lang;
  const LOCALE = { en: 'en-CA', 'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-HK', pa: 'pa-IN', tl: 'fil-PH' };
  const isZh = () => LANG.startsWith('zh');
  const t = (k, v) => {
    let s = (LANG !== 'en' && I18N.dict[LANG] && I18N.dict[LANG][k]) || k;
    if (v) for (const key in v) s = s.split('{' + key + '}').join(v[key]);
    return s;
  };
  // translated content (titles / descriptions); falls back to English
  const tr = (o, f) => (o.tr && o.tr[LANG] && o.tr[LANG][f]) || (RX.CONTENT && RX.CONTENT[LANG] && RX.CONTENT[LANG][o.id] && RX.CONTENT[LANG][o.id][f]) || o[f];
  const placeName = (p) => (isZh() && p.nameZh ? `${p.nameZh} · ${p.name}` : p.name);

  const typeOf = (id) => RX.REPORT_TYPES.find((x) => x.id === id) || RX.REPORT_TYPES.at(-1);
  const catOf = (id) => RX.CATS.find((c) => c.id === id) || {};
  const catWord = (id) => { const c = catOf(id); return t(c.word || c.label || 'Event'); };
  let me = { ...DEFAULT_CENTER, real: false };
  let filter = 'all';

  /* ---------------- utils ---------------- */
  const hash = (s) => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  const goingAvatars = (o, n = 3) => { if (!o.going) return []; const h = hash(o.id); const out = []; for (let k = 0; out.length < Math.min(n, o.going); k++) { const i = (h + k * 5) % RX.PEOPLE.length; if (!out.includes(i) && i !== st.avatar) out.push(i); } return out; };
  const dist = (a, b) => { const R = 6371e3, r = Math.PI / 180; const dLa = (b.lat - a.lat) * r, dLo = (b.lng - a.lng) * r; const x = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
  const fmtDist = (m) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(m < 10000 ? 1 : 0)} km`);
  const ago = (ts) => {
    const m = Math.max(0, Math.round((Date.now() - ts) / 60000));
    if (m < 1) return t('just now'); if (m < 60) return t('{n} min ago', { n: m });
    const h = Math.round(m / 60); if (h < 24) return t('{n} hr ago', { n: h });
    const d = Math.round(h / 24); return d === 1 ? t('1 day ago') : t('{n} days ago', { n: d });
  };
  const toMin = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const fmtTime = (s) => {
    let [h, m] = s.split(':').map(Number);
    if (LANG !== 'en') return new Date(2024, 0, 1, h, m).toLocaleTimeString(LOCALE[LANG], { hour: 'numeric', minute: '2-digit' });
    const ap = h >= 12 && h < 24 ? 'PM' : 'AM'; h = h % 12 || 12; return m ? `${h}:${String(m).padStart(2, '0')} ${ap}` : `${h} ${ap}`;
  };
  const fmtDay = (date) => date.toLocaleDateString(LOCALE[LANG], { weekday: 'short', month: 'short', day: 'numeric' });
  const dayLabel = (d) => { if (d === 0) return t('Today'); if (d === 1) return t('Tomorrow'); const dt = new Date(); dt.setDate(dt.getDate() + d); return fmtDay(dt); };
  const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const daysUntil = (iso) => { const [y, m, d] = iso.split('-').map(Number); const n = new Date(); return Math.round((new Date(y, m - 1, d) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 86400000); };
  const fmtDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return fmtDay(new Date(y, m - 1, d)); };
  const weekday = (wd) => new Date(2024, 0, 7 + wd).toLocaleDateString(LOCALE[LANG], { weekday: 'short' });
  const isLive = (o) => { if (o.anytime) return true; if (o.d !== 0 || o.cat === 'jobs') return false; const n = new Date(); const now = n.getHours() * 60 + n.getMinutes(); return now >= toMin(o.s) && now <= toMin(o.e); };
  function normalizeOpps() {
    const n = new Date(), wdNow = n.getDay(), mins = n.getHours() * 60 + n.getMinutes();
    for (const o of RX.OPPS) if (o.wd != null) { let d = (o.wd - wdNow + 7) % 7; if (d === 0 && mins > toMin(o.e)) d = 7; o.d = d; }
  }
  const whenText = (o) => {
    const range = () => `${fmtTime(o.s)} – ${o.e === '23:59' ? t('late') : fmtTime(o.e)}`;
    if (o.anytime) return t('Open anytime · self-guided');
    if (o.wd != null && o.cat !== 'jobs') return t('Every {day}', { day: weekday(o.wd) }) + ` · ${range()}` + (o.d === 0 ? ` · ${t('today')}` : o.d === 1 ? ` · ${t('tomorrow')}` : '');
    if (o.cat === 'jobs') return `${t(o.dateLabel || 'Apply by')} ${dayLabel(o.d)}`;
    return `${dayLabel(o.d)} · ${range()}`;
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
  const toast = (msg, ms = 2600) => { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), ms); };

  async function api(path, opts = {}) {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), opts.timeout || 20000);
    try {
      const r = await fetch('/api/' + path, { method: opts.method || 'GET', headers: { 'Content-Type': 'application/json' }, body: opts.body ? JSON.stringify(opts.body) : undefined, signal: ctl.signal });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || t('Server error ({n})', { n: r.status }));
      return j;
    } catch (e) { throw new Error(e.name === 'AbortError' ? t('The connection timed out.') : e.message === 'Failed to fetch' ? t('No connection — check your internet and try again.') : e.message); }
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
  const levelLabel = (a) => t(a.level.label);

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
    const base = RX.OPPS.filter((o) => !o.community && !o.gen);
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
    else { st.tilt = map.getPitch() < 10; save(); map.easeTo({ pitch: st.tilt ? 54 : 0, duration: 700 }); toast(st.tilt ? t('3D view') : t('Top-down view')); }
  };
  $('#locateBtn').onclick = async () => {
    toast(t('Finding you…'), 1500);
    const p = await getPosition();
    if (p && inRichmond(p.lat, p.lng)) { me = { lat: p.lat, lng: p.lng, real: true }; renderMarkers(); map.flyTo({ center: [p.lng, p.lat], zoom: 16, duration: 1400 }); }
    else { toast(p ? t('You’re outside Richmond — showing City Centre') : t('Location unavailable — showing City Centre')); map.flyTo({ center: [me.lng, me.lat], zoom: 15.5, duration: 1400 }); }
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
    if (filter === 'zh') return RX.OPPS.filter((o) => o.zh);
    return RX.OPPS.filter((o) => o.cat === filter);
  }
  const visiblePlaces = () => (filter === 'zh' || (filter === 'all' && st.layers.zhPlaces) ? RX.PLACES : []);
  function countFor(id) {
    if (id === 'all') return RX.OPPS.length;
    if (id === 'live') return RX.OPPS.filter(isLive).length;
    if (id === 'zh') return RX.OPPS.filter((o) => o.zh).length + RX.PLACES.length;
    return RX.OPPS.filter((o) => o.cat === id).length;
  }
  function renderChips() {
    $('#chips').innerHTML = RX.CATS.map((c) => {
      const showCount = c.id !== 'all' && c.id !== 'safety';
      const pre = c.id === 'live' ? '<span class="dot-live"></span>' : c.id === 'safety' ? `<span style="display:grid;width:16px">${I.shield}</span>` : c.id === 'zh' ? '<span class="zh-mark">中</span>' : '';
      return `<button class="chip glass ${c.id === filter ? 'active' : ''} ${c.id}" data-id="${c.id}" role="tab">${pre}${esc(t(c.label))}${showCount ? `<span class="cnt">${countFor(c.id)}</span>` : ''}</button>`;
    }).join('');
    $$('#chips .chip').forEach((b) => (b.onclick = () => setFilter(b.dataset.id)));
  }
  function setFilter(id) {
    filter = id; renderChips(); applyLayerVisibility(); renderMarkers(); closeSheets();
    if (id === 'safety') {
      loadSafety();
      map.fitBounds([[-123.2, 49.115], [-122.96, 49.205]], { padding: { top: 120, bottom: 120, left: 30, right: 30 }, pitch: Math.min(map.getPitch(), 20), bearing: 0, duration: 900 });
    } else if (id === 'zh') {
      map.flyTo({ center: [-123.1345, 49.1745], zoom: 13.6, pitch: Math.min(map.getPitch(), 45), duration: 900 });
      toast(t('Showing Mandarin & Cantonese friendly places and activities'), 3000);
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
  const zhBadge = '<span class="zh-dot">中</span>';

  function oppMarker(o, mode) {
    const live = isLive(o) && !o.anytime;
    if (mode === 'callout') {
      const el = elx(`<div class="mk mk-callout">
        <div class="mk-card glass">
          <img class="mk-3d" src="${IC(o.icon)}" alt="">
          <img class="av" src="${creatorOf(o).av}" alt="">
          <span class="t">${esc(tr(o, 'short') || tr(o, 'title'))}</span>
          ${o.going ? `<div class="mk-stack glass">${stackHTML(goingAvatars(o), Math.max(0, o.going - 3))}</div>` : ''}
        </div>
        <div class="mk-stem"></div><div class="mk-foot"></div></div>`);
      el.onclick = (e) => { e.stopPropagation(); openDetail(o); };
      return el;
    }
    const el = elx(`<div class="mk mk-bubble ${live ? 'live' : ''}"><div class="b glass"><img src="${IC(o.icon)}" alt="">${o.zh && filter !== 'zh' ? zhBadge : ''}</div>${mode === 'label' ? `<div class="lbl glass">${esc(tr(o, 'title'))}</div>` : ''}<div class="mk-stem"></div></div>`);
    el.onclick = (e) => { e.stopPropagation(); openDetail(o); };
    return el;
  }
  function placeMarker(p, mode) {
    const el = elx(`<div class="mk mk-bubble mk-place"><div class="b glass"><img src="${IC(p.icon)}" alt="">${zhBadge}</div>${mode === 'label' ? `<div class="lbl glass">${esc(placeName(p))}</div>` : ''}<div class="mk-stem"></div></div>`);
    el.onclick = (e) => { e.stopPropagation(); openPlace(p); };
    return el;
  }

  function renderMarkers() {
    markers.forEach((m) => m.remove()); markers = [];
    const z = map.getZoom();

    if (safetyVisible()) {
      for (const a of safety) {
        const [w, s, e, n] = a.box;
        const el = elx(`<div class="mk mk-area glass"><span class="sc" style="background:${a.level.color}">${a.score}</span>${z >= 12.2 ? esc(a.name) : ''}</div>`);
        el.onclick = (ev) => { ev.stopPropagation(); openArea(a.id); };
        addMarker(el, (w + e) / 2, (s + n) / 2, 'center');
      }
    }

    const opps = visibleOpps().slice();
    const places = visiblePlaces().map((p) => ({ ...p, isPlace: true }));
    const callouts = z >= 12.8 && filter !== 'zh' ? opps.filter((o) => o.featured) : [];
    const rest = opps.filter((o) => !callouts.includes(o)).concat(places).sort((a, b) => b.lat - a.lat);
    const R = z < 13.3 ? 96 : z < 16 ? 104 : z < 17 ? 60 : 0, clusters = [];
    for (const o of rest) {
      const p = map.project([o.lng, o.lat]);
      const c = R && clusters.find((c) => Math.hypot(c.x - p.x, c.y - p.y) < R);
      if (c) c.items.push(o); else clusters.push({ x: p.x, y: p.y, items: [o] });
    }
    for (const c of clusters) {
      if (c.items.length === 1) {
        const o = c.items[0], mode = z >= 16.3 && !o.isPlace ? 'callout' : z >= 15.2 ? 'label' : 'bubble';
        addMarker(o.isPlace ? placeMarker(o, mode) : oppMarker(o, mode), o.lng, o.lat); continue;
      }
      const lat = c.items.reduce((s, o) => s + o.lat, 0) / c.items.length, lng = c.items.reduce((s, o) => s + o.lng, 0) / c.items.length;
      const avs = [...new Set(c.items.filter((o) => !o.community && !o.isPlace).map((o) => o.by))].slice(0, 3);
      const people = c.items.reduce((s, o) => s + (o.going || 0), 0);
      const zhCount = c.items.filter((o) => o.isPlace || o.zh).length;
      const el = elx(`<div class="mk mk-cluster">${c.items.length >= 5 && avs.length ? `<div class="stack-wrap glass">${stackHTML(avs, people - avs.length)}</div>` : ''}<div class="num ${filter === 'zh' ? 'zh' : ''}">${c.items.length}${zhCount && filter !== 'zh' && zhCount === c.items.length ? zhBadge : ''}</div><div class="tri"></div></div>`);
      el.onclick = (e) => { e.stopPropagation(); const b = new maplibregl.LngLatBounds(); c.items.forEach((o) => b.extend([o.lng, o.lat])); map.fitBounds(b, { padding: { top: 160, bottom: 160, left: 80, right: 80 }, maxZoom: 16.6, duration: 800, pitch: map.getPitch(), bearing: map.getBearing() }); };
      addMarker(el, lng, lat);
    }
    for (const o of callouts) addMarker(oppMarker(o, 'callout'), o.lng, o.lat);

    if (st.layers.friends && z >= 13.8 && filter !== 'safety' && filter !== 'zh') {
      for (const f of RX.FRIENDS.filter((f, i) => i === 0 || z >= 15.6)) {
        const p = RX.PEOPLE[f.p];
        const el = elx(`<div class="mk mk-person"><div class="ptag">${esc(t('{name} nearby', { name: p.name }))}</div><div class="ring"><img src="${AV(f.p)}" alt=""></div><div class="mk-stem"></div></div>`);
        el.onclick = (e) => { e.stopPropagation(); toast(`${p.name} · ${t(f.note)} · ${t('{d} away', { d: fmtDist(dist(me, f)) })}`); };
        addMarker(el, f.lng, f.lat);
      }
    }

    if (filter === 'safety') return;
    const meEl = elx(`<div class="mk mk-me ${z < 13 ? 'sm' : ''}"><div class="hex"><img src="${AV(st.avatar)}" alt=""></div></div>`);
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
  const MINI = ['#reportInfoSheet', '#menuSheet', '#chooserSheet', '#areaSheet', '#placeSheet', '#langSheet'];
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
      if (e.target.closest('input, textarea, select, .tags, .r-grid, .lang-grid')) return;
      const scroller = e.target.closest('.card, .r-body'); if (scroller && scroller.scrollTop > 0 && !e.target.closest('.grab, .r-head, .d-head')) return;
      y0 = e.touches[0].clientY; dy = 0; sheet.classList.add('dragging');
    }, { passive: true });
    sheet.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); if (dy > 4) sheet.style.transform = `translateY(${dy}px)`; }, { passive: true });
    sheet.addEventListener('touchend', () => { if (y0 == null) return; sheet.classList.remove('dragging'); y0 = null; if (dy > 110) onClose(); else sheet.style.transform = ''; });
  }

  /* ---------------- opportunity detail ---------------- */
  function primaryLabel(o) {
    if (st.completed[o.id]) return [t('Completed'), 'joined', I.check];
    if (st.joined[o.id]) return [o.cat === 'jobs' ? t('Application sent') : t('Check in · +{n} XP', { n: o.xp }), 'joined', I.check];
    const l = { study: 'Join Study Group', quest: 'Start Challenge', jobs: 'Apply Now', volunteer: 'Sign Up to Volunteer', events: 'I’m Going', youth: 'Join Program', sports: 'Join In', arts: 'I’m Going', outdoors: 'Join Activity', seniors: 'Join' }[o.cat] || 'Join';
    return [t(l), '', `<span class="play">${I.play}</span>`];
  }
  function openDetail(o, { fly = true } = {}) {
    MINI.forEach((s) => closeSheet($(s)));
    const live = isLive(o);
    const [lbl, cls, ic] = primaryLabel(o);
    const creator = creatorOf(o);
    const going = goingAvatars(o);
    const sh = $('#detailSheet');
    sh.innerHTML = `
      <div class="card">
        <div class="grab"></div>
        <div class="d-head">
          <div class="d-type"><img src="${IC(o.cat === 'quest' ? 'target' : o.icon)}" alt="">${esc(catWord(o.cat))}</div>
          <div class="d-going">${going.length ? stackHTML(going, 0) : ''}<span class="pill">${o.going > 3 ? '+' + (o.going - 3) : o.going ? esc(t('{n} going', { n: o.going })) : esc(t('New'))}</span></div>
        </div>
        <h2 class="d-title">${esc(tr(o, 'title'))}</h2>
        <div class="d-rewards">
          <span><i class="coin-ic">${I.star}</i>+${o.xp} XP</span>
          <span><i class="coin-ic">G</i>+${o.gold} ${esc(t('Gold'))}</span>
        </div>
        <div class="d-meta">
          <div>${I.clock}${live && !o.anytime ? `<span class="live">● ${esc(t('Live now'))}</span> · ` : ''}${esc(whenText(o))}</div>
          <div>${I.pin}${esc(o.place)} · ${esc(t('{d} away', { d: fmtDist(dist(me, o)) }))}</div>
          ${o.pay ? `<div>${I.money}${esc(t(o.pay))}</div>` : ''}
          ${o.cost ? `<div>${I.money}${esc(t(o.cost))}</div>` : ''}
          ${o.zh ? `<div class="zh-line">${I.speak}${esc(t('Mandarin / Cantonese friendly'))}</div>` : ''}
        </div>
        ${o.community ? `<div class="comm-badge"><img src="/assets/favicon.png" alt="">${esc(t('Community event · Approved by City of Richmond'))}</div>` : ''}
        <p class="d-desc">${esc(tr(o, 'desc'))}</p>
        ${LANG !== 'en' && tr(o, 'desc') === o.desc ? `<div class="orig-note">${esc(t('Description shown in the organizer’s language.'))}</div>` : ''}
        <button class="btn green block ${cls}" id="dPrimary">${ic}${esc(lbl)}</button>
        <div class="d-row2">
          <button class="btn ghost" id="dDir">${I.nav}${esc(t('Directions'))}</button>
          <button class="btn ghost" id="dShare">${I.share}${esc(t('Share'))}</button>
        </div>
      </div>
      <div class="d-foot">
        <img class="av" src="${creator.av}" alt="">
        <div class="who"><small>${esc(o.community ? t('Organized by') : t('Created by'))}</small><b>${esc(creator.name)}</b></div>
        <button class="add" id="dAdd" aria-label="${esc(t('Add friend'))}">${I.userplus}</button>
      </div>`;
    openSheet(sh); document.body.classList.add('detail-open');
    history.replaceState(null, '', '#opp=' + o.id);
    if (fly) map.easeTo({ center: [o.lng, o.lat], zoom: Math.max(map.getZoom(), 15.4), padding: { top: 60, bottom: window.innerHeight * 0.66, left: 0, right: 0 }, duration: 900 });
    $('#dPrimary').onclick = () => onPrimary(o);
    $('#dDir').onclick = () => directions(o.lat, o.lng, o.place);
    $('#dShare').onclick = () => share(tr(o, 'title'), `${tr(o, 'title')} — ${o.place}, Richmond. ${whenText(o)}`, location.origin + '/#opp=' + o.id);
    $('#dAdd').onclick = (e) => { e.currentTarget.innerHTML = I.check; e.currentTarget.style.color = 'var(--green)'; toast(t('Friend request sent to {name}', { name: creator.name })); };
  }
  enableDrag($('#detailSheet'), '.card, .d-foot', closeSheets);
  const directions = (lat, lng, label) => { const q = `${lat},${lng}`; window.open(isIOS ? `https://maps.apple.com/?daddr=${q}&q=${encodeURIComponent(label)}` : `https://www.google.com/maps/dir/?api=1&destination=${q}`, '_blank'); };

  function onPrimary(o) {
    if (st.completed[o.id]) { toast(t('You already completed this one 🎉')); return; }
    if (!st.joined[o.id]) {
      st.joined[o.id] = Date.now(); save();
      toast(o.cat === 'jobs' ? t('Application started — saved to your Quests') : o.cat === 'quest' ? t('Challenge started! Check in when you arrive.') : t('You’re in! Added to your Quests.'));
    } else if (o.cat !== 'jobs') {
      const d = dist(me, o);
      if (me.real && d > 400) { toast(t('Get within 400 m to check in (you’re {d} away)', { d: fmtDist(d) })); return; }
      st.completed[o.id] = Date.now(); delete st.joined[o.id]; st.xp += o.xp; st.gold += o.gold; save();
      toast(t('Checked in! +{xp} XP · +{gold} Gold', { xp: o.xp, gold: o.gold }));
    } else { toast(t('Application already sent')); return; }
    openDetail(o, { fly: false });
  }
  async function share(title, text, url) {
    try { if (navigator.share) { await navigator.share({ title, text, url }); return; } } catch { return; }
    try { await navigator.clipboard.writeText(`${text} ${url || ''}`.trim()); toast(t('Copied to clipboard')); } catch { toast(t('Sharing not available')); }
  }
  function openFromHash() {
    const m = location.hash.match(/opp=([\w-]+)/); if (!m) return;
    const o = RX.OPPS.find((x) => x.id === m[1]); if (o) setTimeout(() => openDetail(o), 1200);
  }

  /* ---------------- Chinese-friendly place sheet ---------------- */
  const KIND_LABEL = { restaurant: 'Restaurant', cafe: 'Café', tea: 'Bubble tea & tea', bakery: 'Bakery', supermarket: 'Supermarket', mall: 'Shopping centre', culture: 'Community & culture' };
  function openPlace(p) {
    MINI.forEach((s) => closeSheet($(s)));
    const sh = $('#placeSheet');
    const cuisine = (p.cuisine || []).map((c) => t(c)).join(' · ');
    sh.innerHTML = `<div class="grab"></div>
      <div style="display:flex;gap:12px;align-items:center;margin-top:8px">
        <div class="item" style="padding:0;box-shadow:none;width:auto"><div class="ic"><img src="${IC(p.icon)}" alt=""></div></div>
        <div style="flex:1;min-width:0"><h3 style="margin:0">${esc(p.nameZh && isZh() ? p.nameZh : p.name)}</h3>
          <div class="sub" style="margin:2px 0 0">${esc(p.nameZh && isZh() ? p.name + ' · ' : p.nameZh ? p.nameZh + ' · ' : '')}${esc(t(KIND_LABEL[p.kind] || 'Place'))}${cuisine ? ' · ' + esc(cuisine) : ''}</div></div>
      </div>
      <div class="zh-card"><span class="zh-big">中</span><div><b>${esc(t('Chinese-friendly'))}</b><small>${esc(t(p.reason))}</small></div></div>
      <div class="review" style="margin-top:12px;background:#f6f6f4;box-shadow:none">
        ${p.addr ? `<div class="row"><span class="k">${esc(t('Address'))}</span><span class="v">${esc(p.addr)}</span></div>` : ''}
        ${p.hood ? `<div class="row"><span class="k">${esc(t('Area'))}</span><span class="v">${esc(p.hood)}</span></div>` : ''}
        <div class="row"><span class="k">${esc(t('Distance'))}</span><span class="v">${esc(fmtDist(dist(me, p)))}</span></div>
      </div>
      <div class="privacy">${I.speak}<span>${esc(t('Languages spoken aren’t verified with the business. Listed from OpenStreetMap data.'))}</span></div>
      <div class="d-row2" style="margin-top:12px"><button class="btn green" id="plDir">${I.nav}${esc(t('Directions'))}</button><button class="btn ghost" id="plShare">${I.share}${esc(t('Share'))}</button></div>`;
    openSheet(sh);
    map.easeTo({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), 16), duration: 700 });
    $('#plDir').onclick = () => directions(p.lat, p.lng, p.name);
    $('#plShare').onclick = () => share(p.name, `${placeName(p)} — ${p.addr || 'Richmond, BC'}`, `https://www.google.com/maps?q=${p.lat},${p.lng}`);
  }
  enableDrag($('#placeSheet'), '.grab, h3, .sub', closeSheets);

  /* ---------------- area safety sheet ---------------- */
  function areaCardHTML(a, big = true) {
    const types = SAFE.TYPES.map((x) => ({ x, n: a.byType[x] || 0 })).sort((p, q) => q.n - p.n);
    const max = Math.max(1, ...types.map((x) => x.n));
    const ch = a.prevTotal ? Math.round(((a.total - a.prevTotal) / a.prevTotal) * 100) : 0;
    return `<div class="area-top">
        <div class="ring" style="--p:${a.score};--c:${a.level.color}"><b>${a.score}</b></div>
        <div><h3>${esc(a.name)}</h3><span class="lvl-pill" style="background:${a.level.color}">${esc(levelLabel(a))}</span>
        <div class="trend ${ch > 0 ? 'up' : ch < 0 ? 'down' : ''}">${esc(t('{n} reports in the last 30 days', { n: a.total }))}${ch ? ` · ${ch > 0 ? '▲' : '▼'} ${Math.abs(ch)}%` : ''}</div></div>
      </div>
      ${big ? `<div>${types.map(({ x, n }) => { const ty = typeOf(x); return `<div class="tbar"><img src="${IC(ty.icon)}" alt=""><span class="nm">${esc(t(ty.label))}</span><span class="tr"><i style="width:${(n / max) * 100}%;background:${ty.color}"></i></span><span class="n">${n}</span></div>`; }).join('')}</div>` : ''}`;
  }
  const privacyHTML = () => `<div class="privacy">${I.lock}<span>${esc(t('Individual reports are private and only seen by City staff. Scores combine all reports in each area over the last 30 days. Area boundaries are approximate.'))}</span></div>`;
  function openArea(id) {
    const a = areaById(id); if (!a) return;
    MINI.forEach((s) => closeSheet($(s)));
    const sh = $('#areaSheet');
    sh.innerHTML = `<div class="grab"></div>${areaCardHTML(a)}${privacyHTML()}
      <button class="btn dark block" style="margin-top:14px" id="arReport">${I.plus}${esc(t('Report an issue in {area}', { area: a.name }))}</button>`;
    openSheet(sh);
    $('#arReport').onclick = () => { closeSheets(); openReport(); };
  }
  enableDrag($('#areaSheet'), '.grab, .area-top', closeSheets);

  /* ---------------- my report detail ---------------- */
  const qText = (ty, k) => t((ty.questions.find((q) => q.id === k) || { q: k }).q);
  const ansText = (v) => (Array.isArray(v) ? v.map((x) => t(x)).join(', ') : t(v));
  function openMyReport(r) {
    const ty = typeOf(r.type);
    const sh = $('#reportInfoSheet');
    const ans = Object.entries(r.answers || {}).filter(([, v]) => (Array.isArray(v) ? v.length : v));
    sh.innerHTML = `<div class="grab"></div>
      <div style="display:flex;gap:12px;align-items:center;margin-top:8px">
        <div class="item" style="padding:0;box-shadow:none;width:auto"><div class="ic"><img src="${IC(ty.icon)}" alt=""></div></div>
        <div style="flex:1;min-width:0"><h3 style="margin:0">${esc(t(ty.label))}</h3><div class="sub" style="margin:2px 0 0">${esc(r.addr)}</div></div>
        <span class="status ${esc(r.status)}">${esc(t(r.status))}</span>
      </div>
      ${r.statusNote ? `<div class="notice">${esc(t('City staff'))}: ${esc(r.statusNote)}</div>` : ''}
      ${r.photo ? `<img src="${r.photo}" alt="" style="width:100%;border-radius:20px;margin-top:14px;max-height:240px;object-fit:cover">` : ''}
      <div class="review" style="margin-top:14px;background:#f6f6f4;box-shadow:none">
        <div class="row"><span class="k">${esc(t('Reference'))}</span><span class="v">${esc(r.ref)}</span></div>
        <div class="row"><span class="k">${esc(t('Sent'))}</span><span class="v">${ago(r.ts)}</span></div>
        <div class="row"><span class="k">${esc(t('When'))}</span><span class="v">${esc(t(r.when))}</span></div>
        ${ans.map(([k, v]) => `<div class="row"><span class="k">${esc(qText(ty, k))}</span><span class="v">${esc(ansText(v))}</span></div>`).join('')}
        ${r.note ? `<div class="row"><span class="k">${esc(t('Description'))}</span><span class="v">${esc(r.note)}</span></div>` : ''}
      </div>
      <div class="privacy">${I.lock}<span>${esc(t('Only you and City of Richmond staff can see this report.'))}</span></div>`;
    openSheet(sh);
    map.easeTo({ center: [r.lng, r.lat], zoom: Math.max(map.getZoom(), 15.5), duration: 700 });
  }
  enableDrag($('#reportInfoSheet'), '.grab, h3, .sub', closeSheets);

  /* ---------------- "+" chooser ---------------- */
  const sosHTML = () => `<a class="sos" href="tel:911"><img src="${IC('sos')}" alt=""><div><b>${esc(t('Emergency?'))}</b><small>${esc(t('Life in danger, crime in progress, fire or overdose'))}</small></div><span class="call">${esc(t('Call 911'))}</span></a>`;
  $('#plusBtn').onclick = () => {
    closeSheets();
    const sh = $('#chooserSheet');
    sh.innerHTML = `<div class="grab"></div><h3>${esc(t('What would you like to do?'))}</h3>
      <div style="margin-top:12px">${sosHTML()}</div>
      <button class="choice" id="chReport"><img src="${IC('warning')}" alt=""><div><b>${esc(t('Report an issue'))}</b><small>${esc(t('Safety, drug use, needles, vandalism, roads and more. Sent privately to City staff.'))}</small></div>${I.chev}</button>
      <button class="choice" id="chEvent"><img src="${IC('event')}" alt=""><div><b>${esc(t('Create an event'))}</b><small>${esc(t('Submit your event for City of Richmond approval. Approved events appear on the map.'))}</small></div>${I.chev}</button>`;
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
        <div class="a"><b>${L.locating ? esc(t('Finding your location…')) : esc(L.addr || t('No location yet'))}</b>
        <small>${esc(L.locating ? t('Using GPS') : L.lat == null ? t('Use one of the options below') : L.approx ? t('Approximate — tap “Pick on map” to adjust') : L.acc ? t('Your location · ±{n} m', { n: Math.round(L.acc) }) : t('Selected location'))}</small></div></div>
      <div class="loc-actions">
        <button type="button" data-a="gps">${I.gps}${esc(t('My location'))}</button>
        <button type="button" data-a="map">${I.map}${esc(t('Pick on map'))}</button>
        <button type="button" data-a="type">${I.keyboard}${esc(t('Type'))}</button>
      </div>
      <input class="addr-input" placeholder="${esc(t('Street address or intersection'))}" autocomplete="off">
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
        sug.innerHTML = res.length ? res.map((r, i) => `<button type="button" data-i="${i}">${esc(r.label)}</button>`).join('') : `<button type="button" disabled>${esc(t('No matches in Richmond — try “Pick on map”'))}</button>`;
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
    $('#pickAddr').textContent = t('Move the map to the exact spot');
    map.on('moveend', onPickMove);
  }
  function onPickMove() { clearTimeout(pickT); pickT = setTimeout(async () => { const c = map.getCenter(); $('#pickAddr').textContent = t('Looking up address…'); $('#pickAddr').textContent = inRichmond(c.lat, c.lng) ? await reverseGeocode(c.lat, c.lng) : t('Outside Richmond — move the pin into Richmond'); }, 250); }
  function endPick() {
    map.off('moveend', onPickMove); document.body.classList.remove('picking'); $('#pickMode').classList.remove('on');
    map.easeTo({ pitch: st.tilt ? 54 : 0, bearing: st.tilt ? -18 : 0, zoom: 15.6, duration: 700 });
    if (pickCtx) { openSheet(pickCtx.sheet, { scrimOn: true }); pickCtx.after(); }
    pickCtx = null;
  }
  $('#pickCancel').onclick = endPick;
  $('#pickConfirm').onclick = async () => {
    const c = map.getCenter();
    if (!inRichmond(c.lat, c.lng)) { toast(t('Please choose a spot inside Richmond')); return; }
    const L = pickCtx.L; Object.assign(L, { lat: c.lat, lng: c.lng, acc: null, approx: false, locating: false });
    L.addr = await reverseGeocode(c.lat, c.lng); endPick();
  };

  function photoPicker(holder, getPhoto, setPhoto) {
    holder.innerHTML = `<div class="photo">
        <label><input type="file" accept="image/*" capture="environment"><img src="${IC('camera')}" alt="">${esc(t('Take photo'))}</label>
        <label><input type="file" accept="image/*">${I.image}${esc(t('Library'))}</label>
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
        prev.innerHTML = `<img src="${getPhoto()}" alt=""><button type="button">×</button>`; prev.classList.add('show'); bindX(); toast(t('Photo attached'));
      };
      img.src = url;
    }));
    bindX();
  }
  // option chips: value stays English (sent to the server), label is translated
  const chipsHTML = (opts, sel, multi, color, labelFn = t) => opts.map((o) => `<button type="button" class="tag ${(multi ? (sel || []).includes(o) : sel === o) ? 'sel' : ''}" style="--c:${color || 'var(--green)'}" data-v="${esc(o)}">${esc(labelFn(o))}</button>`).join('');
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
  const headHTML = (title, back) => `<div class="grab"></div><div class="r-head"><div class="ttl">${back ? `<button class="back" data-back aria-label="${esc(t('Back'))}">${I.back}</button>` : ''}<h2>${esc(title)}</h2></div><button class="x" data-close aria-label="${esc(t('Close'))}">${I.x}</button></div>`;
  const reqMark = '<span class="req">*</span>';
  const optMark = () => `<span class="opt">${esc(t('optional'))}</span>`;
  function reportMissing() {
    const m = [];
    if (!R.when) m.push(t('when it happened'));
    for (const q of typeOf(R.type).questions) { const v = R.answers[q.id]; if (q.required && (q.multi ? !(v && v.length) : !v)) m.push(t(q.q).replace(/[?？]$/, '')); }
    if (R.loc.lat == null || R.loc.locating) m.push(t('location'));
    if (R.type === 'other' && R.note.trim().length < 10) m.push(t('a short description'));
    if (!R.anon && R.name.trim().length < 2) m.push(t('your name'));
    return m;
  }
  function urgentWarning() {
    const a = R.answers;
    if (R.type === 'overdose' && (a.awake === 'No' || a.awake === 'Not sure'))
      return `<b>${esc(t('If someone is not responding, call 911 now.'))}</b> ${esc(t('Stay with them, give naloxone if you have it, and follow the dispatcher’s instructions.'))} <a href="tel:911">${esc(t('Call 911'))} →</a>`;
    if (R.type === 'overdose') return `${esc(t('If anyone is unresponsive, not breathing or turning blue, call 911 immediately.'))} <a href="tel:911">911</a> · ${esc(t('Substance use support: HealthLink BC'))} <a href="tel:811">811</a>`;
    if ((R.type === 'suspicious' && a.now === 'Yes, right now') || (R.type === 'animal' && a.danger === 'Yes'))
      return `${esc(t('If someone is in danger or a crime is happening right now, call 911.'))} <a href="tel:911">911</a> · ${esc(t('Richmond RCMP non-emergency'))} <a href="tel:6042781212">604-278-1212</a>`;
    return '';
  }
  function renderReport() {
    const sh = $('#reportSheet');
    if (R.step === 'type') {
      sh.innerHTML = `${headHTML(t('Report an issue'))}
        <div class="r-body">
          ${sosHTML()}
          <div class="r-label">${esc(t('What type of issue is it?'))}</div>
          <div class="r-grid">${RX.REPORT_TYPES.map((x) => `<button class="r-type" data-t="${x.id}" style="--c:${x.color}"><img src="${IC(x.icon)}" alt="">${esc(t(x.label))}</button>`).join('')}</div>
          <div class="privacy" style="margin:16px 6px 0">${I.lock}<span>${esc(t('Reports are sent privately to City of Richmond staff. Other people never see your report — it only adds to the area’s safety score.'))}</span></div>
        </div>`;
      $$('.r-type', sh).forEach((b) => (b.onclick = () => {
        if (R.type !== b.dataset.t) R.answers = {};
        R.type = b.dataset.t; R.step = 'details'; renderReport();
        if (R.loc.lat == null && !R.loc.locating) locate(R.loc, () => R && R.step === 'details' && renderReportLoc());
      }));
    } else if (R.step === 'details') {
      const ty = typeOf(R.type);
      sh.innerHTML = `${headHTML(t('Details'), true)}${stepsHTML(2, 3)}
        <div class="r-body">
          <span class="type-chip" style="margin-top:6px"><img src="${IC(ty.icon)}" alt="">${esc(t(ty.label))}</span>
          <div class="warn" id="rWarn"></div>
          <div class="q"><div class="q-l">${esc(t('When did this happen?'))}${reqMark}</div><div class="tags" data-q="__when">${chipsHTML(RX.WHEN, R.when, false, ty.color)}</div></div>
          ${ty.questions.map((q) => `<div class="q"><div class="q-l">${esc(t(q.q))}${q.required ? reqMark : optMark()}${q.multi ? `<span class="opt">· ${esc(t('pick all that apply'))}</span>` : ''}</div><div class="tags" data-q="${q.id}">${chipsHTML(q.opts, R.answers[q.id], q.multi, ty.color)}</div></div>`).join('')}
          <div class="q"><div class="q-l">${esc(t('Where?'))}${reqMark}</div><div class="r-card" id="rLoc"></div></div>
          <div class="q"><div class="q-l">${esc(t('Describe what you saw'))}${R.type === 'other' ? reqMark : optMark()}</div>
            <textarea class="note" id="rNote" maxlength="1000" placeholder="${esc(R.type === 'other' ? t('What is the issue? (at least 10 characters)') : t('Anything that helps staff find or fix it'))}">${esc(R.note)}</textarea></div>
          <div class="q"><div class="q-l">${esc(t('Photo'))}${optMark()}</div><div id="rPhoto"></div></div>
          <div class="q"><div class="q-l">${esc(t('Your contact details'))}</div>
            <div class="box"><div class="row"><span class="l">${esc(t('Report anonymously'))}</span><label class="switch"><input type="checkbox" id="rAnon" ${R.anon ? 'checked' : ''}><span></span></label></div></div>
            <div id="rContact" style="display:${R.anon ? 'none' : 'block'};margin-top:10px">
              <input class="field" id="rName" placeholder="${esc(t('Your name'))} *" value="${esc(R.name)}" maxlength="80" autocomplete="name">
              <input class="field" id="rPhone" placeholder="${esc(t('Phone (optional, if staff need to follow up)'))}" value="${esc(R.phone)}" maxlength="30" inputmode="tel" autocomplete="tel" style="margin-top:8px">
            </div></div>
        </div>
        <div class="r-submit"><button class="btn dark block" id="rNext">${esc(t('Review report'))}</button><div class="missing" id="rMissing"></div></div>`;
      bindChips($('[data-q="__when"]', sh), false, () => R.when, (v) => (R.when = v), updateReportCTA);
      for (const q of ty.questions) bindChips($(`[data-q="${q.id}"]`, sh), q.multi, () => R.answers[q.id], (v) => (R.answers[q.id] = v), () => { renderWarn(); updateReportCTA(); });
      $('#rNote').oninput = (e) => { R.note = e.target.value; updateReportCTA(); };
      $('#rAnon').onchange = (e) => { R.anon = e.target.checked; st.anon = R.anon; save(); $('#rContact').style.display = R.anon ? 'none' : 'block'; updateReportCTA(); };
      $('#rName').oninput = (e) => { R.name = e.target.value; updateReportCTA(); };
      $('#rPhone').oninput = (e) => (R.phone = e.target.value);
      photoPicker($('#rPhoto'), () => R.photo, (p) => (R.photo = p));
      $('#rNext').onclick = () => { const m = reportMissing(); if (m.length) { $('#rMissing').textContent = t('Still needed: {list}', { list: m.join(', ') }); return; } R.step = 'review'; R.error = ''; renderReport(); };
      renderReportLoc(); renderWarn(); updateReportCTA();
    } else if (R.step === 'review') {
      const ty = typeOf(R.type);
      const rows = [[t('Type'), t(ty.label)], [t('When'), t(R.when)], ...ty.questions.filter((q) => (q.multi ? (R.answers[q.id] || []).length : R.answers[q.id])).map((q) => [t(q.q), ansText(R.answers[q.id])]), [t('Location'), R.loc.addr], [t('Description'), R.note.trim() || '—'], [t('Contact'), R.anon ? t('Anonymous') : [R.name, R.phone].filter(Boolean).join(' · ')]];
      const area = (SAFE.areaAt(R.loc.lat, R.loc.lng) || { name: t('the area') }).name;
      sh.innerHTML = `${headHTML(t('Review & send'), true)}${stepsHTML(3, 3)}
        <div class="r-body">
          <div class="review">${rows.map(([k, v]) => `<div class="row"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`).join('')}
            ${R.photo ? `<img class="ph" src="${R.photo}" alt="">` : ''}</div>
          <div class="notice">${esc(t('This report goes privately to City of Richmond staff. Other users can’t see it — it only counts toward {area}’s safety score.', { area }))}</div>
          <div class="notice" style="background:#fff1f2;color:#9f1239">${esc(t('Reports are not monitored 24/7. In an emergency always call 911.'))}</div>
          <div class="err ${R.error ? 'show' : ''}">${esc(R.error)}</div>
        </div>
        <div class="r-submit"><button class="btn red block" id="rSend" ${R.sending ? 'disabled' : ''}>${esc(R.sending ? t('Sending…') : t('Submit report'))}</button></div>`;
      $('#rSend').onclick = submitReport;
    } else if (R.step === 'done') {
      const r = R.done, ty = typeOf(r.type);
      sh.innerHTML = `${headHTML('')}
        <div class="r-body"><div class="done">
          <div class="big">${I.check}</div><h3>${esc(t('Report submitted'))}</h3>
          <p>${esc(t('{type} at {addr} was sent to City of Richmond staff.', { type: t(ty.label), addr: r.addr }))}</p>
          <div class="ref">${esc(r.ref)}</div>
          <p class="xp">+10 XP · ${esc(t('Community Guardian'))}</p>
          <p style="font-size:13.5px;color:var(--muted);margin-top:14px">${esc(t('Track its status in Activity → My Reports. For urgent non-emergency police matters call Richmond RCMP:'))} <a href="tel:6042781212" class="num">604-278-1212</a></p>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;padding:0 6px">
          <button class="btn green block" id="dnAct">${esc(t('View my reports'))}</button>
          <button class="btn ghost block" data-close>${esc(t('Done'))}</button>
        </div></div>`;
      $('#dnAct').onclick = () => { closeForm('report'); switchTab('activity', false, 'mine'); };
    }
    $$('[data-close]', sh).forEach((b) => (b.onclick = () => closeForm('report')));
    const back = $('[data-back]', sh); if (back) back.onclick = () => { R.step = R.step === 'review' ? 'details' : 'type'; renderReport(); };
  }
  function renderReportLoc() { const box = $('#rLoc'); if (box && R) renderLocCard(box, R.loc, () => { if (R && R.step === 'details') { renderReportLoc(); updateReportCTA(); } }, $('#reportSheet')); }
  function renderWarn() { const w = $('#rWarn'); if (!w) return; const h = urgentWarning(); w.innerHTML = h; w.classList.toggle('show', !!h); }
  function updateReportCTA() { const m = reportMissing(); const b = $('#rNext'); if (!b) return; b.classList.toggle('green', !m.length); b.classList.toggle('dark', !!m.length); $('#rMissing').textContent = m.length ? t('Still needed: {list}', { list: m.join(', ') }) : ''; }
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
  const evCatLabel = (c) => (c === 'events' ? t('Community event') : catWord(c));
  function openEventForm() {
    switchTab('explore', true); closeSheets();
    E = { step: 'form', title: '', cat: null, date: '', start: '', end: '', loc: newLoc(), place: '', desc: '', organizer: st.name || '', contact: '', costType: 'Free', cost: '', expected: null, agree: false, sending: false, error: '' };
    renderEvent();
    openSheet($('#eventSheet'), { scrimOn: true }); document.body.classList.add('report-open');
  }
  enableDrag($('#eventSheet'), '.r-head', () => closeForm('event'));
  function eventMissing() {
    const m = [];
    if (E.title.trim().length < 4) m.push(t('event name'));
    if (!E.cat) m.push(t('category'));
    if (!E.date || E.date < todayISO()) m.push(t('date'));
    if (!E.start || !E.end) m.push(t('start and end time')); else if (E.end <= E.start) m.push(t('an end time after the start'));
    if (E.loc.lat == null || E.loc.locating) m.push(t('location'));
    if (E.place.trim().length < 3) m.push(t('venue name'));
    if (E.desc.trim().length < 20) m.push(t('description (20+ characters)'));
    if (!E.expected) m.push(t('expected attendance'));
    if (E.organizer.trim().length < 2) m.push(t('organizer'));
    if (E.contact.trim().length < 5) m.push(t('contact'));
    if (!E.agree) m.push(t('confirmation'));
    return m;
  }
  function renderEvent() {
    const sh = $('#eventSheet');
    if (E.step === 'form') {
      const max = new Date(Date.now() + 365 * 86400000).toISOString().slice(0, 10);
      sh.innerHTML = `${headHTML(t('Create an event'))}${stepsHTML(1, 2)}
        <div class="r-body">
          <div class="notice" style="margin-top:4px">${esc(t('Events aren’t published right away. Your request goes to the City of Richmond’s events team for review, and approved events appear on the map for everyone.'))}</div>
          <div class="q"><div class="q-l">${esc(t('Event name'))}${reqMark}</div><input class="field" id="eTitle" maxlength="80" placeholder="${esc(t('e.g. Steveston Community Picnic'))}" value="${esc(E.title)}"></div>
          <div class="q"><div class="q-l">${esc(t('Category'))}${reqMark}</div><div class="tags" id="eCat">${chipsHTML(RX.EVENT_CATS, E.cat, false, null, evCatLabel)}</div></div>
          <div class="q"><div class="q-l">${esc(t('Date'))}${reqMark}</div><input class="field" id="eDate" type="date" min="${todayISO()}" max="${max}" value="${esc(E.date)}"></div>
          <div class="q row2"><div><div class="q-l">${esc(t('Starts'))}${reqMark}</div><input class="field" id="eStart" type="time" value="${esc(E.start)}"></div><div><div class="q-l">${esc(t('Ends'))}${reqMark}</div><input class="field" id="eEnd" type="time" value="${esc(E.end)}"></div></div>
          <div class="q"><div class="q-l">${esc(t('Location in Richmond'))}${reqMark}</div><div class="r-card" id="eLoc"></div></div>
          <div class="q"><div class="q-l">${esc(t('Venue / place name'))}${reqMark}</div><input class="field" id="ePlace" maxlength="80" placeholder="${esc(t('e.g. Minoru Park — north field'))}" value="${esc(E.place)}"></div>
          <div class="q"><div class="q-l">${esc(t('Description'))}${reqMark}</div><textarea class="note" id="eDesc" maxlength="1500" placeholder="${esc(t('What’s happening, who it’s for, what to bring…'))}">${esc(E.desc)}</textarea></div>
          <div class="q"><div class="q-l">${esc(t('Cost'))}</div><div class="tags" id="eCost">${chipsHTML(['Free', 'Paid'], E.costType)}</div>
            <input class="field" id="eCostTxt" placeholder="${esc(t('Price, e.g. $10 per person'))}" maxlength="40" value="${esc(E.cost)}" style="margin-top:8px;display:${E.costType === 'Paid' ? 'block' : 'none'}"></div>
          <div class="q"><div class="q-l">${esc(t('Expected attendance'))}${reqMark}</div><div class="tags" id="eSize">${chipsHTML(RX.EVENT_SIZES, E.expected)}</div></div>
          <div class="q"><div class="q-l">${esc(t('Organizer'))}${reqMark}</div><input class="field" id="eOrg" maxlength="80" placeholder="${esc(t('Your name or organization'))}" value="${esc(E.organizer)}"></div>
          <div class="q"><div class="q-l">${esc(t('Contact for City staff'))}${reqMark}</div><input class="field" id="eContact" maxlength="120" placeholder="${esc(t('Email or phone (not shown publicly)'))}" value="${esc(E.contact)}"></div>
          <div class="q"><label class="check"><input type="checkbox" id="eAgree" ${E.agree ? 'checked' : ''}><span>${esc(t('I confirm the details are accurate and I’ll get any permits the City requires (e.g. park bookings, road closures, food or alcohol).'))}</span></label></div>
        </div>
        <div class="r-submit"><button class="btn dark block" id="eNext">${esc(t('Review request'))}</button><div class="missing" id="eMissing"></div></div>`;
      const bindIn = (id, k) => ($('#' + id).oninput = (e) => { E[k] = e.target.value; updateEventCTA(); });
      bindIn('eTitle', 'title'); bindIn('eDate', 'date'); bindIn('eStart', 'start'); bindIn('eEnd', 'end'); bindIn('ePlace', 'place'); bindIn('eDesc', 'desc'); bindIn('eOrg', 'organizer'); bindIn('eContact', 'contact'); bindIn('eCostTxt', 'cost');
      ['eDate', 'eStart', 'eEnd'].forEach((id) => ($('#' + id).onchange = $('#' + id).oninput));
      bindChips($('#eCat'), false, () => E.cat, (v) => (E.cat = v), updateEventCTA);
      bindChips($('#eSize'), false, () => E.expected, (v) => (E.expected = v), updateEventCTA);
      bindChips($('#eCost'), false, () => E.costType, (v) => { E.costType = v || 'Free'; $('#eCostTxt').style.display = E.costType === 'Paid' ? 'block' : 'none'; });
      $('#eAgree').onchange = (e) => { E.agree = e.target.checked; updateEventCTA(); };
      $('#eNext').onclick = () => { const m = eventMissing(); if (m.length) { $('#eMissing').textContent = t('Still needed: {list}', { list: m.join(', ') }); return; } E.step = 'review'; E.error = ''; renderEvent(); };
      renderEventLoc(); updateEventCTA();
    } else if (E.step === 'review') {
      const rows = [[t('Event'), E.title], [t('Category'), evCatLabel(E.cat)], [t('Date'), fmtDate(E.date)], [t('Time'), `${fmtTime(E.start)} – ${fmtTime(E.end)}`], [t('Venue'), E.place], [t('Address'), E.loc.addr], [t('Cost'), E.costType === 'Paid' ? E.cost || t('Paid') : t('Free')], [t('Expected'), t('{n} people', { n: E.expected })], [t('Organizer'), E.organizer], [t('Contact'), `${E.contact} (${t('staff only')})`]];
      sh.innerHTML = `${headHTML(t('Review request'), true)}${stepsHTML(2, 2)}
        <div class="r-body">
          <div class="review">${rows.map(([k, v]) => `<div class="row"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`).join('')}</div>
          <div class="review" style="margin-top:10px;padding:14px 16px;font-size:14px;font-weight:500;line-height:1.5">${esc(E.desc)}</div>
          <div class="notice">${esc(t('Your event will be sent to the City of Richmond for review. It will not appear on the map until it’s approved. Staff may contact you if they need more information.'))}</div>
          <div class="err ${E.error ? 'show' : ''}">${esc(E.error)}</div>
        </div>
        <div class="r-submit"><button class="btn green block" id="eSend" ${E.sending ? 'disabled' : ''}>${esc(E.sending ? t('Sending…') : t('Send for approval'))}</button></div>`;
      $('#eSend').onclick = submitEvent;
    } else if (E.step === 'done') {
      sh.innerHTML = `${headHTML('')}
        <div class="r-body"><div class="done">
          <div class="big">${I.check}</div><h3>${esc(t('Sent for review'))}</h3>
          <p>${esc(t('{title} was submitted to the City of Richmond.', { title: E.title }))}</p>
          <div class="ref"><span class="status pending">${esc(t('Pending review'))}</span></div>
          <p style="font-size:13.5px;color:var(--muted);margin-top:8px">${esc(t('Once staff approve it, it shows up on the map for everyone. You’ll see updates in Activity, and your requests are listed under Quests.'))}</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;padding:0 6px">
          <button class="btn green block" id="eMine">${esc(t('View my event requests'))}</button>
          <button class="btn ghost block" data-close>${esc(t('Done'))}</button>
        </div></div>`;
      $('#eMine').onclick = () => { closeForm('event'); switchTab('quests'); };
    }
    $$('[data-close]', sh).forEach((b) => (b.onclick = () => closeForm('event')));
    const back = $('[data-back]', sh); if (back) back.onclick = () => { E.step = 'form'; renderEvent(); };
  }
  function renderEventLoc() { const box = $('#eLoc'); if (box && E) renderLocCard(box, E.loc, () => { if (E && E.step === 'form') { renderEventLoc(); updateEventCTA(); } }, $('#eventSheet')); }
  function updateEventCTA() { const m = eventMissing(); const b = $('#eNext'); if (!b) return; b.classList.toggle('green', !m.length); b.classList.toggle('dark', !!m.length); $('#eMissing').textContent = m.length ? t('Still needed: {list}', { list: m.join(', ') }) : ''; }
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

  /* ---------------- language picker ---------------- */
  const langGrid = () => `<div class="lang-grid">${I18N.langs.map((l) => `<button class="lang-opt ${l.id === LANG ? 'on' : ''}" data-lang="${l.id}"><b>${esc(l.label)}</b><small>${esc(l.en)}</small></button>`).join('')}</div>`;
  const langFooter = () => `<div class="lang-foot">${I.globe}${I18N.langs.map((l) => `<button data-lang="${l.id}" class="${l.id === LANG ? 'on' : ''}">${esc(l.label)}</button>`).join('')}</div>`;
  function bindLang(root) { $$('[data-lang]', root).forEach((b) => (b.onclick = () => setLang(b.dataset.lang))); }
  function openLangSheet() {
    closeSheets();
    const sh = $('#langSheet');
    sh.innerHTML = `<div class="grab"></div><h3>${I.globe.replace('class="i"', 'class="i" style="display:inline;width:20px;height:20px;vertical-align:-3px;margin-right:6px"')}${esc(t('Language'))}</h3><div class="sub">${esc(t('Choose the app language'))}</div>${langGrid()}`;
    bindLang(sh); openSheet(sh, { scrimOn: true });
  }
  $('#langBtn').onclick = openLangSheet;
  enableDrag($('#langSheet'), '.grab, h3, .sub', closeSheets);
  function applyStatic() {
    document.documentElement.lang = LANG === 'zh-Hans' ? 'zh-CN' : LANG === 'zh-Hant' ? 'zh-HK' : LANG;
    document.body.dataset.lang = LANG;
    $$('[data-t]').forEach((el) => (el.textContent = t(el.dataset.t)));
    $('#langBtn').innerHTML = `<span class="lang-code">${esc((I18N.langs.find((l) => l.id === LANG) || {}).short || 'EN')}</span>`;
  }
  function setLang(l) {
    if (!I18N.langs.some((x) => x.id === l)) return;
    LANG = st.lang = l; save(); applyStatic(); closeSheets();
    renderChips(); renderMarkers(); updateBadge();
    if (tab === 'activity') renderActivity(); if (tab === 'quests') renderQuests(); if (tab === 'profile') renderProfile();
    if (R) renderReport(); if (E) renderEvent();
    toast(t('Language changed'));
  }

  /* ---------------- menu (filters & layers) ---------------- */
  $('#menuBtn').onclick = () => {
    const L = st.layers;
    const sw = (id, on) => `<label class="switch"><input type="checkbox" data-k="${id}" ${on ? 'checked' : ''}><span></span></label>`;
    $('#menuSheet').innerHTML = `<div class="grab"></div><h3>${esc(t('Map layers'))}</h3><div class="sub">${esc(t('Choose what shows on the satellite map'))}</div>
      <div class="row"><span class="l"><img src="${IC('target')}" alt="">${esc(t('Opportunities'))}</span>${sw('opps', L.opps)}</div>
      <div class="row"><span class="l"><span class="zh-big sm">中</span>${esc(t('Chinese-friendly places'))}</span>${sw('zhPlaces', L.zhPlaces)}</div>
      <div class="row"><span class="l"><img src="${IC('police')}" alt="">${esc(t('Area safety scores'))}</span>${sw('safety', L.safety)}</div>
      <div class="row"><span class="l"><img src="${IC('volunteer')}" alt="">${esc(t('Friends nearby'))}</span>${sw('friends', L.friends)}</div>
      <div class="row"><span class="l"><img src="${IC('park')}" alt="">${esc(t('Quest zones'))}</span>${sw('zones', L.zones)}</div>
      <div class="row"><span class="l"><img src="${IC('pin')}" alt="">${esc(t('Street names'))}</span>${sw('labels', L.labels)}</div>
      <div class="row"><span class="l"><img src="${IC('city')}" alt="">${esc(t('3D tilted view'))}</span>${sw('tilt', st.tilt)}</div>
      <div class="row" id="mLang" style="cursor:pointer"><span class="l"><span class="zh-big sm" style="background:#111">${I.globe}</span>${esc(t('Language'))}</span><b>${esc((I18N.langs.find((l) => l.id === LANG) || {}).label)} ›</b></div>
      <button class="btn ghost block" style="margin-top:12px" id="mReset">${esc(t('Reset map view'))}</button>`;
    $$('#menuSheet input').forEach((i) => (i.onchange = () => {
      const k = i.dataset.k;
      if (k === 'tilt') { st.tilt = i.checked; map.easeTo({ pitch: st.tilt ? 54 : 0, duration: 700 }); }
      else st.layers[k] = i.checked;
      save(); applyLayerVisibility(); renderMarkers(); renderChips();
    }));
    $('#mLang').onclick = openLangSheet;
    $('#mReset').onclick = () => { closeSheets(); setFilter('all'); map.flyTo({ center: [-123.1385, 49.1668], zoom: 14.6, pitch: st.tilt ? 54 : 0, bearing: st.tilt ? -18 : 0, duration: 1200 }); };
    closeSheets(); openSheet($('#menuSheet'), { scrimOn: true });
  };
  enableDrag($('#menuSheet'), '.grab, h3, .sub', closeSheets);

  /* ---------------- tabs & panels ---------------- */
  let tab = 'explore';
  $$('.tab').forEach((b) => (b.onclick = () => switchTab(b.dataset.tab)));
  function switchTab(tb, silent, sub) {
    tab = tb;
    $$('.tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === tb));
    $$('.panel').forEach((p) => p.classList.remove('open'));
    document.body.classList.toggle('panel-open', tb !== 'explore');
    document.body.classList.toggle('light-ui', tb !== 'explore');
    if (tb === 'explore') return;
    closeSheets();
    if (tb === 'activity') { renderActivity(sub); refreshMine(); loadSafety(); }
    if (tb === 'quests') { renderQuests(); refreshMine(); }
    if (tb === 'profile') renderProfile();
    const p = $('#panel-' + tb); p.classList.add('open'); p.scrollTop = 0;
  }
  const backToMap = (fn) => { switchTab('explore'); setTimeout(fn, 250); };
  const titleHTML = (h) => `<div class="p-title"><h1>${esc(h)}</h1><img class="logo" src="/assets/richmond-logo.png" alt="City of Richmond"></div>`;

  /* notifications */
  const EV_STATUS = { pending: 'Pending review', approved: 'Approved', changes: 'Changes requested', declined: 'Declined' };
  const B = (s) => `<b>${esc(s)}</b>`;
  function notifications() {
    const list = [], o = (id) => RX.OPPS.find((x) => x.id === id), f = st.firstRun;
    for (const r of st.myReports.slice(0, 6)) {
      const ty = typeOf(r.type);
      list.push({ ts: r.ts, icon: IC(ty.icon), text: t('Your report {ref} was sent to City staff', { ref: B(r.ref) }), sub: r.addr, act: () => switchTab('activity', false, 'mine') });
      if (r.updatedAt > r.ts) list.push({ ts: r.updatedAt, icon: IC(ty.icon), text: t('Your report {ref} is now {status}', { ref: B(r.ref), status: B(t(r.status)) }), sub: r.statusNote || r.addr, act: () => backToMap(() => openMyReport(r)) });
    }
    for (const e of st.myEvents.slice(0, 6)) {
      list.push({ ts: e.submittedAt, icon: IC('event'), text: t('{title} was sent to the City for review', { title: B(e.title) }), sub: fmtDate(e.date), act: () => switchTab('quests') });
      if (e.status !== 'pending') {
        const txt = e.status === 'approved' ? t('{title} was approved and is now on the map 🎉', { title: B(e.title) }) : e.status === 'changes' ? t('City staff asked for changes to {title}', { title: B(e.title) }) : t('{title} was not approved', { title: B(e.title) });
        list.push({ ts: e.updatedAt, icon: IC(e.status === 'approved' ? 'trophy' : 'megaphone'), text: txt, sub: e.reviewNote || fmtDate(e.date), act: () => { const op = o('ev-' + e.id); if (op) backToMap(() => openDetail(op)); else switchTab('quests'); } });
      }
    }
    const T = (x) => B(tr(o(x), 'title'));
    list.push({ ts: f - 12 * 60000, av: AV(0), text: t('{name} invited you to {title}', { name: B('Elizabeth'), title: B(isZh() ? tr(o('coffee'), 'title').split(/[：:]/)[0] : 'Coffee Explorer') }), sub: t('{n} explorers joined', { n: 23 }), act: () => backToMap(() => openDetail(o('coffee'))) });
    list.push({ ts: f - 50 * 60000, av: AV(1), text: t('{name} and {n} others are on the {title}', { name: B('Mei'), n: 12, title: T('dumpling') }), sub: t('Group check-ins earn bonus Gold'), act: () => backToMap(() => openDetail(o('dumpling'))) });
    list.push({ ts: f - 3 * 3600000 + 60000, icon: IC('volunteer'), text: t('New volunteer shift: {title}', { title: T('hampers') }), sub: `Lansdowne Centre · ${t('{n} going', { n: 33 })}`, act: () => backToMap(() => openDetail(o('hampers'))) });
    list.push({ ts: f - 26 * 3600000, icon: IC('job'), text: t('Hiring: {title}', { title: T('lifeguard') }), sub: 'Watermania · $24.10/hr', act: () => backToMap(() => openDetail(o('lifeguard'))) });
    Object.keys(st.completed).forEach((id) => { const x = o(id); if (x) list.push({ ts: st.completed[id], icon: IC('trophy'), text: t('You completed {title}', { title: B(tr(x, 'title')) }), sub: `+${x.xp} XP · +${x.gold} ${t('Gold')}` }); });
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
      body = `<button class="btn red block" id="aNew" style="margin-bottom:12px">${I.plus}${esc(t('Report an issue'))}</button>
        <div class="list">${st.myReports.map((r) => { const ty = typeOf(r.type); return `<button class="item" data-r="${esc(r.id)}"><div class="ic"><img src="${IC(ty.icon)}" alt=""></div><div class="tx"><b>${esc(t(ty.label))}</b><small>${esc(r.addr)}</small><small>${ago(r.ts)} · ${esc(r.ref)}</small>${r.statusNote ? `<small class="note-s">${esc(t('City staff'))}: ${esc(r.statusNote)}</small>` : ''}</div><div class="rt"><span class="status ${esc(r.status)}">${esc(t(r.status))}</span></div></button>`; }).join('') || `<div class="empty">${esc(t('You haven’t sent any reports yet.'))}<br>${esc(t('Reports are private — only you and City staff can see them.'))}</div>`}</div>`;
    } else {
      const mine = SAFE.areaAt(me.lat, me.lng);
      const a = mine && areaById(mine.id);
      body = `${a ? `<div class="h-sec" style="margin-top:4px"><span>${esc(me.real ? t('Your area') : t('Near you'))}</span></div><button class="your-area" data-a="${a.id}" style="width:100%;text-align:left">${areaCardHTML(a, false)}</button>` : ''}
        <div class="h-sec"><span>${esc(t('All Richmond areas'))}</span><span>${esc(t('Safety score'))}</span></div>
        <div class="list">${safety.slice().sort((x, y) => y.score - x.score).map((x) => `<button class="arow" data-a="${x.id}"><span class="sc" style="background:${x.level.color}">${x.score}</span><span class="tx"><b>${esc(x.name)}</b><small>${esc(levelLabel(x))} · ${esc(t('{n} reports / 30 days', { n: x.total }))}</small></span><span class="mini-bar"><i style="width:${x.score}%;background:${x.level.color}"></i></span></button>`).join('')}</div>
        ${privacyHTML()}`;
    }
    p.innerHTML = `${titleHTML(t('Activity'))}
      <div class="seg"><button data-s="updates" class="${actSeg === 'updates' ? 'on' : ''}">${esc(t('Updates'))}${unread ? ` (${unread})` : ''}</button><button data-s="mine" class="${actSeg === 'mine' ? 'on' : ''}">${esc(t('My Reports'))}</button><button data-s="safety" class="${actSeg === 'safety' ? 'on' : ''}">${esc(t('Area Safety'))}</button></div>${body}${langFooter()}`;
    $$('.seg button', p).forEach((b) => (b.onclick = () => { if (actSeg === 'updates') markRead(); renderActivity(b.dataset.s); }));
    $$('[data-n]', p).forEach((b) => (b.onclick = () => { const n = notifs[+b.dataset.n]; markRead(); n.act && n.act(); }));
    $$('[data-r]', p).forEach((b) => (b.onclick = () => { const r = st.myReports.find((x) => x.id === b.dataset.r); if (r) backToMap(() => openMyReport(r)); }));
    $$('[data-a]', p).forEach((b) => (b.onclick = () => { const id = b.dataset.a; backToMap(() => { setFilter('safety'); setTimeout(() => openArea(id), 950); }); }));
    const nb = $('#aNew', p); if (nb) nb.onclick = () => openReport();
    bindLang(p);
    if (actSeg === 'updates') setTimeout(() => { if (tab === 'activity') markRead(); }, 2500);
  }

  let qFilter = 'all', qSearch = '';
  function renderQuests() {
    const p = $('#panel-quests');
    const cats = RX.CATS.filter((c) => c.id !== 'safety');
    p.innerHTML = `${titleHTML(t('Quests'))}
      <div class="search">${I.search}<input id="qS" placeholder="${esc(t('Search opportunities in Richmond'))}" value="${esc(qSearch)}"></div>
      <button class="btn outline block" id="qCreate" style="height:50px;font-size:15px;margin-bottom:14px">${I.plus}${esc(t('Create an event · sent for City approval'))}</button>
      <div class="chips-light">${cats.map((c) => `<button data-c="${c.id}" class="${qFilter === c.id ? 'on' : ''}">${c.id === 'zh' ? '<span class="zh-mark">中</span>' : ''}${esc(t(c.label))}</button>`).join('')}</div>
      <div id="qList"></div>${langFooter()}`;
    $$('.chips-light button', p).forEach((b) => (b.onclick = () => { qFilter = b.dataset.c; $$('.chips-light button', p).forEach((x) => x.classList.toggle('on', x === b)); renderQList(); }));
    $('#qS').oninput = (e) => { qSearch = e.target.value; renderQList(); };
    $('#qCreate').onclick = () => openEventForm();
    bindLang(p);
    renderQList();
  }
  function renderQList() {
    const q = qSearch.trim().toLowerCase();
    const match = (o) => !q || [o.title, tr(o, 'title'), o.place, t(catOf(o.cat).label || '')].join(' ').toLowerCase().includes(q);
    const items = RX.OPPS.filter((o) => (qFilter === 'all' || (qFilter === 'live' ? isLive(o) : qFilter === 'zh' ? o.zh : o.cat === qFilter)) && match(o));
    const item = (o) => `<button class="item" data-o="${o.id}"><div class="ic"><img src="${IC(o.icon)}" alt="">${o.zh ? zhBadge : ''}</div><div class="tx"><b>${esc(tr(o, 'title'))}</b><small>${esc(o.place)} · ${fmtDist(dist(me, o))}</small><small>${esc(o.pay ? t(o.pay) + ' · ' : '')}${esc(whenText(o))}</small></div><div class="rt">${isLive(o) && !o.anytime ? `<span class="live-b">${esc(t('LIVE'))}</span>` : ''}${st.completed[o.id] ? `<span class="xp-b">✓ ${esc(t('Done'))}</span>` : `<span class="xp-b">+${o.xp} XP</span>`}</div></button>`;
    const mine = items.filter((o) => st.joined[o.id] || st.completed[o.id]);
    const rest = items.filter((o) => !st.joined[o.id] && !st.completed[o.id]).sort((a, b) => sortKey(a) - sortKey(b) || dist(me, a) - dist(me, b));
    const reqs = st.myEvents.map((e) => `<button class="item" data-ev="${e.id}"><div class="ic"><img src="${IC(CAT_ICON[e.cat] || 'event')}" alt=""></div><div class="tx"><b>${esc(e.title)}</b><small>${esc(e.place)} · ${fmtDate(e.date)}</small><small>${esc(t('Submitted {ago}', { ago: ago(e.submittedAt) }))}</small>${e.reviewNote ? `<small class="note-s">${esc(t('City staff'))}: ${esc(e.reviewNote)}</small>` : ''}</div><div class="rt"><span class="status ${e.status}">${esc(t(EV_STATUS[e.status] || e.status))}</span></div></button>`).join('');
    const places = qFilter === 'zh' ? RX.PLACES.filter((pl) => !q || [pl.name, pl.nameZh || '', (pl.cuisine || []).join(' ')].join(' ').toLowerCase().includes(q)).sort((a, b) => dist(me, a) - dist(me, b)) : [];
    const placeItem = (pl) => `<button class="item" data-pl="${pl.id}"><div class="ic"><img src="${IC(pl.icon)}" alt="">${zhBadge}</div><div class="tx"><b>${esc(placeName(pl))}</b><small>${esc(t(KIND_LABEL[pl.kind] || 'Place'))}${(pl.cuisine || []).length ? ' · ' + esc(pl.cuisine.map((c) => t(c)).join(' · ')) : ''}</small><small>${esc(pl.addr || pl.hood || '')} · ${fmtDist(dist(me, pl))}</small></div></button>`;
    $('#qList').innerHTML =
      (qFilter === 'zh' ? `<div class="zh-card" style="margin:0 0 4px"><span class="zh-big">中</span><div><b>${esc(t('Chinese-friendly Richmond'))}</b><small>${esc(t('Places and activities where Mandarin or Cantonese speakers are welcome. Places are based on Chinese cuisine and community data from OpenStreetMap.'))}</small></div></div>` : '') +
      (st.myEvents.length && qFilter !== 'zh' ? `<div class="h-sec"><span>${esc(t('My event requests'))}</span><span>${st.myEvents.length}</span></div><div class="list">${reqs}</div>` : '') +
      (mine.length ? `<div class="h-sec"><span>${esc(t('Your quests'))}</span><span>${mine.length}</span></div><div class="list">${mine.map(item).join('')}</div>` : '') +
      `<div class="h-sec"><span>${esc(qFilter === 'zh' ? t('Chinese-friendly activities') : t('Happening in Richmond'))}</span><span>${rest.length}</span></div><div class="list">${rest.map(item).join('') || `<div class="empty">${esc(t('Nothing matches — try another filter'))}</div>`}</div>` +
      (places.length ? `<div class="h-sec"><span>${esc(t('Chinese-friendly places'))}</span><span>${places.length}</span></div><div class="list">${places.slice(0, 120).map(placeItem).join('')}</div>` : '');
    $$('#qList [data-o]').forEach((b) => (b.onclick = () => { const o = RX.OPPS.find((x) => x.id === b.dataset.o); backToMap(() => openDetail(o)); }));
    $$('#qList [data-pl]').forEach((b) => (b.onclick = () => { const pl = RX.PLACES.find((x) => x.id === b.dataset.pl); backToMap(() => { if (filter !== 'zh') setFilter('zh'); setTimeout(() => openPlace(pl), 950); }); }));
    $$('#qList [data-ev]').forEach((b) => (b.onclick = () => {
      const e = st.myEvents.find((x) => x.id === b.dataset.ev);
      const op = RX.OPPS.find((x) => x.id === 'ev-' + e.id);
      if (e.status === 'approved' && op) backToMap(() => openDetail(op));
      else toast(e.status === 'pending' ? t('Waiting for City review — it’s not on the map yet') : e.status === 'changes' ? t('City staff asked for changes — submit an updated request') : t('This request was not approved'));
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
    const installHint = isIOS ? t('In Safari tap Share → “Add to Home Screen”') : t('Open your browser menu → “Install app” / “Add to Home screen”');
    p.innerHTML = `${titleHTML(t('Profile'))}
      <div class="profile-card">
        <div class="hex-av"><img src="${AV(st.avatar)}" alt=""></div>
        <input class="name-input" id="pName" value="${esc(st.name)}" aria-label="${esc(t('Your name'))}">
        <div class="lvl">${esc(t('Level {n} · Richmond Explorer', { n: lvl }))}</div>
        <div class="bar"><i style="width:${(into / 500) * 100}%"></i></div>
        <div class="bar-l"><span>${st.xp} XP</span><span>${esc(t('{n} XP to level {l}', { n: 500 - into, l: lvl + 1 }))}</span></div>
      </div>
      <div class="stats"><div class="stat"><b>${nDone}</b><small>${esc(t('Completed'))}</small></div><div class="stat"><b>${nRep}</b><small>${esc(t('Reports'))}</small></div><div class="stat"><b>${st.myEvents.length}</b><small>${esc(t('Events'))}</small></div></div>
      <div class="h-sec"><span>${esc(t('Language'))}</span></div>
      ${langGrid()}
      <div class="h-sec"><span>${esc(t('Badges'))}</span><span>${badges.filter((b) => b[2]).length}/${badges.length}</span></div>
      <div class="badges">${badges.map(([ic, n, on]) => `<div class="bdg ${on ? '' : 'locked'}"><img src="${IC(ic)}" alt="">${esc(t(n))}</div>`).join('')}</div>
      <div class="h-sec"><span>${esc(t('Settings'))}</span></div>
      <div class="box">
        <div class="row"><span class="l">${esc(t('Report anonymously by default'))}</span><label class="switch"><input type="checkbox" id="pAnon" ${st.anon ? 'checked' : ''}><span></span></label></div>
        <div class="row"><span class="l">${esc(t('3D tilted map'))}</span><label class="switch"><input type="checkbox" id="pTilt" ${st.tilt ? 'checked' : ''}><span></span></label></div>
        <div class="row"><span class="l">${esc(t('Show friends on map'))}</span><label class="switch"><input type="checkbox" id="pFriends" ${st.layers.friends ? 'checked' : ''}><span></span></label></div>
      </div>
      <div class="h-sec"><span>${esc(t('Add to your phone'))}</span></div>
      <div class="box"><div class="row"><span class="l"><img src="/assets/apple-touch-icon.png" alt="" style="border-radius:7px">${esc(installHint)}</span></div></div>
      <div class="h-sec"><span>${esc(t('Important numbers'))}</span></div>
      <div class="box">${RX.CONTACTS.map((c) => `<a class="row" href="tel:${c.num.replace(/\D/g, '')}"><span class="l"><img src="${IC(c.icon)}" alt="">${esc(t(c.label))}</span><span class="num" ${c.urgent ? 'style="color:var(--red)"' : ''}>${c.num}</span></a>`).join('')}</div>
      <div class="about"><img src="/assets/richmond-logo.png" alt="City of Richmond">${esc(t('Richmond Explore is a community prototype for Richmond, BC. Reports go privately to City staff and are never shown to other users — the map only shows neighbourhood safety scores. Community events are published only after City review. Built-in listings and people are sample data placed at real Richmond locations (places © OpenStreetMap contributors). In an emergency always call 911.'))}<br><br><a href="/staff" style="color:var(--muted);font-weight:700">${esc(t('City staff portal'))} →</a><br><br><button class="btn ghost" id="pReset">${I.trash}${esc(t('Reset app data'))}</button></div>
      ${langFooter()}`;
    $('#pName').onchange = (e) => { st.name = e.target.value.trim() || 'Explorer'; save(); };
    $('#pAnon').onchange = (e) => { st.anon = e.target.checked; save(); };
    $('#pTilt').onchange = (e) => { st.tilt = e.target.checked; save(); map.easeTo({ pitch: st.tilt ? 54 : 0, duration: 0 }); };
    $('#pFriends').onchange = (e) => { st.layers.friends = e.target.checked; save(); renderMarkers(); };
    $('#pReset').onclick = () => { if (confirm(t('Reset your progress on this device? Reports and event requests already sent stay with the City.'))) { localStorage.removeItem(KEY); localStorage.removeItem('rx-state-v1'); location.reload(); } };
    bindLang(p);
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
  normalizeOpps(); applyStatic();
  renderChips(); updateBadge();
  loadSafety(); loadEvents(); refreshMine();
  setInterval(() => { normalizeOpps(); renderChips(); updateBadge(); }, 60000);
  setInterval(refreshMine, 5 * 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { refreshMine(); loadEvents(); } });
  window.addEventListener('hashchange', openFromHash);
  window.RX_APP = { setLang, t, closeSheets, switchTab }; // for testing
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/sw.js').catch(() => {});
})();
