/* Richmond Explore — app logic */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IC = (n) => `/assets/icons/${n}.png`;
  const AV = (i) => `/assets/avatars/${RX.PEOPLE[i % RX.PEOPLE.length].av}.jpg`;
  const DEFAULT_CENTER = { lat: 49.1632, lng: -123.1352 };
  const BOUNDS = { s: 49.08, n: 49.24, w: -123.26, e: -122.94 };
  const inRichmond = (lat, lng) => lat > BOUNDS.s && lat < BOUNDS.n && lng > BOUNDS.w && lng < BOUNDS.e;

  /* ---------------- icons ---------------- */
  const S = (p, extra = '') => `<svg class="i" viewBox="0 0 24 24" ${extra}>${p}</svg>`;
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
    image: S('<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>'),
    trash: S('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>')
  };
  $$('.ti').forEach((e) => (e.innerHTML = I[e.dataset.i] || ''));
  $('#menuBtn').innerHTML = I.dots;
  $('#locateBtn').innerHTML = I.locate;

  /* ---------------- state ---------------- */
  const KEY = 'rx-state-v1';
  const defaults = {
    name: 'Alex', avatar: 13, xp: 1240, gold: 380,
    joined: { dumpling: Date.now() - 86400000 }, completed: { libpass: Date.now() - 3 * 86400000 },
    myReports: null, anon: true, tilt: true, readNotifs: null,
    layers: { opps: true, reports: false, friends: true, zones: true, labels: false }
  };
  let st;
  try { st = Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { st = { ...defaults }; }
  st.layers = Object.assign({}, defaults.layers, st.layers || {});
  if (!st.myReports) {
    st.myReports = RX.MY_SAMPLE_REPORTS.map((r) => ({ ...r, ts: Date.now() - r.ago * 60000 }));
  }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(st)); }
    catch (e) { // storage full: drop photos from oldest reports and retry
      st.myReports.forEach((r, i) => { if (i < st.myReports.length - 1) delete r.photo; });
      try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {}
    }
  };
  save();

  const communityReports = RX.SAMPLE_REPORTS.map((r, i) => ({ ...r, id: 'c' + i, ts: Date.now() - r.ago * 60000 }));
  const typeOf = (id) => RX.REPORT_TYPES.find((t) => t.id === id) || RX.REPORT_TYPES.at(-1);
  const catOf = (id) => RX.CATS.find((c) => c.id === id) || {};
  let me = { ...DEFAULT_CENTER, real: false };
  let filter = 'all';

  /* ---------------- utils ---------------- */
  const hash = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); };
  const goingAvatars = (o, n = 3) => { const h = hash(o.id); const out = []; for (let k = 0; out.length < n; k++) { const i = (h + k * 5) % RX.PEOPLE.length; if (!out.includes(i) && i !== st.avatar) out.push(i); } return out; };
  const dist = (a, b) => { const R = 6371e3, t = Math.PI / 180; const dLa = (b.lat - a.lat) * t, dLo = (b.lng - a.lng) * t; const x = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * t) * Math.cos(b.lat * t) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
  const fmtDist = (m) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(m < 10000 ? 1 : 0)} km`);
  const ago = (ts) => { const m = Math.max(0, Math.round((Date.now() - ts) / 60000)); if (m < 1) return 'just now'; if (m < 60) return `${m} min ago`; const h = Math.round(m / 60); if (h < 24) return `${h} hr ago`; const d = Math.round(h / 24); return `${d} day${d > 1 ? 's' : ''} ago`; };
  const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const fmtTime = (t) => { let [h, m] = t.split(':').map(Number); const ap = h >= 12 && h < 24 ? 'PM' : 'AM'; h = h % 12 || 12; return m ? `${h}:${String(m).padStart(2, '0')} ${ap}` : `${h} ${ap}`; };
  const dayLabel = (d) => { if (d === 0) return 'Today'; if (d === 1) return 'Tomorrow'; const dt = new Date(); dt.setDate(dt.getDate() + d); return dt.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' }); };
  const isLive = (o) => { if (o.anytime) return true; if (o.d !== 0 || o.cat === 'jobs') return false; const n = new Date(); const now = n.getHours() * 60 + n.getMinutes(); return now >= toMin(o.s) && now <= toMin(o.e); };
  const whenText = (o) => {
    if (o.anytime) return 'Open anytime · self-guided';
    if (o.cat === 'jobs') return `${o.dateLabel || 'Apply by'} ${dayLabel(o.d)}`;
    return `${dayLabel(o.d)} · ${fmtTime(o.s)} – ${o.e === '23:59' ? 'late' : fmtTime(o.e)}`;
  };
  const sortKey = (o) => (o.anytime ? 0 : o.d * 1440 + toMin(o.s));
  const reportStatus = (r) => { if (!r.mine || r.status !== 'Sent') return r.status; const m = (Date.now() - r.ts) / 60000; return m < 2 ? 'Sent' : m < 60 ? 'Received' : 'In progress'; };
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  let toastT;
  const toast = (msg, ms = 2400) => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), ms); };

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

  /* ---------------- map ---------------- */
  const style = {
    version: 8,
    sources: {
      sat: { type: 'raster', tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'], tileSize: 256, maxzoom: 19, attribution: 'Imagery © Esri, Maxar, Earthstar Geographics' },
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

  map.on('load', () => {
    const zones = RX.OPPS.filter((o) => o.zone).map((o) => feat(blob(o.lat, o.lng, o.zone, hash(o.id) % 7), { id: o.id }));
    const beams = RX.OPPS.filter((o) => o.beam).map((o) => feat(rect(o.lat, o.lng, 34, 34, 0.3), { id: o.id }));
    const venues = RX.OPPS.filter((o) => o.venue).map((o) => feat(rect(o.lat, o.lng - 0.0003, 95, 60, 0.35), { id: o.id }));
    map.addSource('zones', { type: 'geojson', data: fc(zones) });
    map.addSource('beams', { type: 'geojson', data: fc(beams) });
    map.addSource('venues', { type: 'geojson', data: fc(venues) });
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
  // never leave the splash up if tiles are slow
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
    if (!map.isStyleLoaded()) return;
    const vis = (b) => (b ? 'visible' : 'none');
    const ids = visibleOpps().map((o) => o.id);
    ['zones-glow', 'zones-fill', 'zones-line', 'beams'].forEach((l) => { map.setLayoutProperty(l, 'visibility', vis(st.layers.zones)); map.setFilter(l, ['in', ['get', 'id'], ['literal', ids]]); });
    map.setFilter('venues', ['in', ['get', 'id'], ['literal', ids]]);
    map.setLayoutProperty('labels', 'visibility', vis(st.layers.labels));
    map.setLayoutProperty('roads', 'visibility', vis(st.layers.labels));
  }

  /* ---------------- filtering ---------------- */
  function visibleOpps() {
    if (!st.layers.opps || filter === 'reports') return [];
    if (filter === 'all') return RX.OPPS;
    if (filter === 'live') return RX.OPPS.filter(isLive);
    return RX.OPPS.filter((o) => o.cat === filter);
  }
  function visibleReports() {
    if (filter === 'reports' || (st.layers.reports && filter === 'all')) return [...st.myReports.map((r) => ({ ...r, id: r.ref })), ...communityReports];
    return [];
  }
  function countFor(id) {
    if (id === 'all') return RX.OPPS.length;
    if (id === 'live') return RX.OPPS.filter(isLive).length;
    if (id === 'reports') return communityReports.length + st.myReports.length;
    return RX.OPPS.filter((o) => o.cat === id).length;
  }
  function renderChips() {
    $('#chips').innerHTML = RX.CATS.map((c) => {
      const n = countFor(c.id);
      return `<button class="chip glass ${c.id === filter ? 'active' : ''} ${c.id}" data-id="${c.id}" role="tab">${c.id === 'live' ? '<span class="dot-live"></span>' : ''}${c.label}${c.id !== 'all' ? `<span class="cnt">${n}</span>` : ''}</button>`;
    }).join('');
    $$('#chips .chip').forEach((b) => (b.onclick = () => setFilter(b.dataset.id)));
  }
  function setFilter(id) {
    filter = id; renderChips(); applyLayerVisibility(); renderMarkers();
    const items = id === 'reports' ? visibleReports() : visibleOpps();
    if (id !== 'all' && items.length) {
      const b = new maplibregl.LngLatBounds(); items.forEach((o) => b.extend([o.lng, o.lat]));
      map.fitBounds(b, { padding: { top: 140, bottom: 140, left: 60, right: 80 }, maxZoom: 15.5, duration: 900, pitch: map.getPitch() });
    }
    const chip = $(`#chips .chip[data-id="${id}"]`); chip && chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  /* ---------------- markers ---------------- */
  let markers = [];
  const addMarker = (el, lng, lat, anchor = 'bottom', offsetPx) => { const m = new maplibregl.Marker({ element: el, anchor, offset: offsetPx }).setLngLat([lng, lat]).addTo(map); markers.push(m); return m; };
  const elx = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };
  const stackHTML = (idxs, more) => `<div class="stack">${idxs.map((i) => `<img src="${AV(i)}" alt="">`).join('')}${more > 0 ? `<span class="more">+${more}</span>` : ''}</div>`;

  function oppMarker(o, mode) {
    const live = isLive(o) && !o.anytime;
    if (mode === 'callout') {
      const el = elx(`<div class="mk mk-callout">
        <div class="mk-card glass">
          <img class="mk-3d" src="${IC(o.icon)}" alt="">
          <img class="av" src="${AV(o.by)}" alt="">
          <span class="t">${esc(o.short || o.title)}</span>
          <div class="mk-stack glass">${stackHTML(goingAvatars(o), Math.max(0, o.going - 3))}</div>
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
    const opps = visibleOpps().slice().sort((a, b) => b.lat - a.lat);

    // featured items float as callouts; everything else clusters into green count pins when crowded
    const callouts = z >= 12.8 ? opps.filter((o) => o.featured) : [];
    const rest = opps.filter((o) => !callouts.includes(o));
    const R = z < 13.3 ? 84 : z < 16 ? 92 : 0, clusters = [];
    for (const o of rest) {
      const p = map.project([o.lng, o.lat]);
      const c = R && clusters.find((c) => Math.hypot(c.x - p.x, c.y - p.y) < R);
      if (c) c.items.push(o); else clusters.push({ x: p.x, y: p.y, items: [o] });
    }
    for (const c of clusters) {
      if (c.items.length === 1) { const o = c.items[0]; addMarker(oppMarker(o, z >= 16.3 ? 'callout' : z >= 15.2 ? 'label' : 'bubble'), o.lng, o.lat); continue; }
      const lat = c.items.reduce((s, o) => s + o.lat, 0) / c.items.length, lng = c.items.reduce((s, o) => s + o.lng, 0) / c.items.length;
      const avs = [...new Set(c.items.map((o) => o.by))].slice(0, 3);
      const people = c.items.reduce((s, o) => s + o.going, 0);
      const el = elx(`<div class="mk mk-cluster">${c.items.length >= 3 ? `<div class="stack-wrap glass">${stackHTML(avs, people - avs.length)}</div>` : ''}<div class="num">${c.items.length}</div><div class="tri"></div></div>`);
      el.onclick = (e) => { e.stopPropagation(); const b = new maplibregl.LngLatBounds(); c.items.forEach((o) => b.extend([o.lng, o.lat])); map.fitBounds(b, { padding: { top: 160, bottom: 160, left: 80, right: 80 }, maxZoom: 16.6, duration: 800, pitch: map.getPitch(), bearing: map.getBearing() }); };
      addMarker(el, lng, lat);
    }
    for (const o of callouts) addMarker(oppMarker(o, 'callout'), o.lng, o.lat);

    // reports
    for (const r of visibleReports()) {
      const t = typeOf(r.type); const status = reportStatus(r);
      const el = elx(`<div class="mk mk-report ${status === 'Resolved' ? 'resolved' : ''} ${r.mine ? 'mine' : ''}" style="--c:${t.color}"><img src="${IC(t.icon)}" alt=""></div>`);
      el.onclick = (e) => { e.stopPropagation(); openReportInfo(r); };
      addMarker(el, r.lng, r.lat, 'center');
    }

    // friends
    if (st.layers.friends && z >= 13.8 && filter !== 'reports') {
      for (const f of RX.FRIENDS.filter((f, i) => i === 0 || z >= 15.6)) {
        const p = RX.PEOPLE[f.p];
        const el = elx(`<div class="mk mk-person"><div class="ptag">${esc(p.name)} nearby</div><div class="ring"><img src="${AV(f.p)}" alt=""></div><div class="mk-stem"></div></div>`);
        el.onclick = (e) => { e.stopPropagation(); toast(`${p.name} ${f.note} · ${fmtDist(dist(me, f))} away`); };
        addMarker(el, f.lng, f.lat);
      }
    }

    // me
    const meEl = elx(`<div class="mk mk-me ${z < 13 ? 'sm' : ''}"><div class="hex"><img src="${AV(st.avatar)}" alt="You"></div></div>`);
    meEl.onclick = (e) => { e.stopPropagation(); switchTab('profile'); };
    addMarker(meEl, me.lng, me.lat);
  }
  let lastZ = 0;
  map.on('zoomend', () => { const z = map.getZoom(); if (Math.abs(z - lastZ) > 0.05) { lastZ = z; renderMarkers(); } });
  map.on('click', () => { closeSheets(); });

  /* ---------------- sheets ---------------- */
  const scrim = $('#scrim');
  function openSheet(el, { scrimOn = false } = {}) { el.classList.add('open'); if (scrimOn) scrim.classList.add('on'); }
  function closeSheet(el) { el.classList.remove('open'); el.style.transform = ''; }
  function closeSheets() {
    if ($('#detailSheet').classList.contains('open')) { closeSheet($('#detailSheet')); document.body.classList.remove('detail-open'); map.easeTo({ padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 500 }); if (location.hash) history.replaceState(null, '', location.pathname); }
    ['#reportInfoSheet', '#menuSheet'].forEach((s) => closeSheet($(s)));
    scrim.classList.remove('on');
  }
  scrim.onclick = () => { if ($('#reportSheet').classList.contains('open')) closeReport(); else closeSheets(); };

  function enableDrag(sheet, handleSel, onClose) {
    let y0 = null, dy = 0;
    sheet.addEventListener('touchstart', (e) => {
      const h = e.target.closest(handleSel); if (!h) return;
      const scroller = e.target.closest('.card, .r-body'); if (scroller && scroller.scrollTop > 0 && !e.target.closest('.grab, .r-head, .d-head')) return;
      y0 = e.touches[0].clientY; dy = 0; sheet.classList.add('dragging');
    }, { passive: true });
    sheet.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); if (dy > 4) sheet.style.transform = `translateY(${dy}px)`; }, { passive: true });
    sheet.addEventListener('touchend', () => { if (y0 == null) return; sheet.classList.remove('dragging'); y0 = null; if (dy > 110) onClose(); else sheet.style.transform = ''; });
  }

  /* ---------------- detail ---------------- */
  let current = null;
  function primaryLabel(o) {
    if (st.completed[o.id]) return ['Completed', 'joined', I.check];
    if (st.joined[o.id]) return [o.cat === 'jobs' ? 'Application sent' : `Check in · +${o.xp} XP`, 'joined', I.check];
    const l = { quest: 'Start Challenge', jobs: 'Apply Now', volunteer: 'Sign Up to Volunteer', events: 'I’m Going', youth: 'Join Program', sports: 'Join In', arts: 'I’m Going', outdoors: 'Join Activity', seniors: 'Join' }[o.cat] || 'Join';
    return [l, '', `<span class="play">${I.play}</span>`];
  }
  function openDetail(o, { fly = true } = {}) {
    current = o; closeSheet($('#reportInfoSheet')); closeSheet($('#menuSheet'));
    const c = catOf(o.cat); const live = isLive(o);
    const [lbl, cls, ic] = primaryLabel(o);
    const creator = RX.PEOPLE[o.by];
    const sh = $('#detailSheet');
    sh.innerHTML = `
      <div class="card">
        <div class="grab"></div>
        <div class="d-head">
          <div class="d-type"><img src="${IC(c.id === 'quest' ? 'target' : o.icon)}" alt="">${esc(c.word || c.label)}</div>
          <div class="d-going">${stackHTML(goingAvatars(o), 0)}<span class="pill">+${Math.max(0, o.going - 3)}</span></div>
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
        </div>
        <p class="d-desc">${esc(o.desc)}</p>
        <button class="btn green block ${cls}" id="dPrimary">${ic}${esc(lbl)}</button>
        <div class="d-row2">
          <button class="btn ghost" id="dDir">${I.nav}Directions</button>
          <button class="btn ghost" id="dShare">${I.share}Share</button>
        </div>
      </div>
      <div class="d-foot">
        <img class="av" src="${AV(o.by)}" alt="">
        <div class="who"><small>Created by</small><b>${esc(creator.name)}</b></div>
        <button class="add" id="dAdd" aria-label="Add friend">${I.userplus}</button>
      </div>`;
    openSheet(sh); document.body.classList.add('detail-open');
    history.replaceState(null, '', '#opp=' + o.id);
    if (fly) {
      const h = window.innerHeight;
      map.easeTo({ center: [o.lng, o.lat], zoom: Math.max(map.getZoom(), 15.4), padding: { top: 60, bottom: h * 0.66, left: 0, right: 0 }, duration: 900 });
    }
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
      toast(o.cat === 'jobs' ? 'Application started — we saved it to your Quests' : o.cat === 'quest' ? 'Challenge started! Check in when you arrive.' : 'You’re in! Added to your Quests.');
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

  /* ---------------- report info sheet ---------------- */
  function openReportInfo(r) {
    const t = typeOf(r.type); const status = reportStatus(r);
    const sh = $('#reportInfoSheet');
    sh.innerHTML = `<div class="grab"></div>
      <div style="display:flex;gap:12px;align-items:center;margin-top:8px">
        <div class="item" style="padding:0;box-shadow:none;width:auto"><div class="ic"><img src="${IC(t.icon)}" alt=""></div></div>
        <div style="flex:1;min-width:0"><h3 style="margin:0">${esc(t.label)}</h3><div class="sub" style="margin:2px 0 0">${esc(r.addr)}</div></div>
        <span class="status ${status}">${status}</span>
      </div>
      ${r.photo ? `<img src="${r.photo}" alt="" style="width:100%;border-radius:20px;margin-top:14px;max-height:260px;object-fit:cover">` : ''}
      <div class="box" style="margin-top:14px;padding:0 14px;box-shadow:none;background:#f6f6f4">
        <div class="row"><span class="l">${I.clock}Reported</span><span>${ago(r.ts)}</span></div>
        ${r.tags && r.tags.length ? `<div class="row"><span class="l">Details</span><span style="text-align:right">${esc(r.tags.join(', '))}</span></div>` : ''}
        ${r.note ? `<div class="row"><span class="l">Note</span><span style="text-align:right">${esc(r.note)}</span></div>` : ''}
        <div class="row"><span class="l">Reference</span><span>${esc(r.ref || 'Community report')}</span></div>
      </div>
      <button class="btn dark block" style="margin-top:14px" id="riSame">${I.plus}Report something here</button>`;
    openSheet(sh);
    map.easeTo({ center: [r.lng, r.lat], zoom: Math.max(map.getZoom(), 15.5), duration: 700 });
    $('#riSame').onclick = () => { closeSheets(); openReport({ lat: r.lat, lng: r.lng, addr: r.addr }); };
  }
  enableDrag($('#reportInfoSheet'), '.grab, h3, .sub', closeSheets);

  /* ---------------- quick report ---------------- */
  let R = null;
  function newReportState(loc) { return { type: null, tags: [], lat: loc?.lat, lng: loc?.lng, addr: loc?.addr || '', locating: !loc, photo: null, note: '', anon: st.anon, done: null }; }
  async function openReport(loc) {
    closeSheets(); switchTab('explore', true);
    R = newReportState(loc); renderReport();
    openSheet($('#reportSheet'), { scrimOn: true }); document.body.classList.add('report-open');
    if (!loc) locateForReport();
  }
  async function locateForReport() {
    R.locating = true; renderLoc();
    const p = await getPosition();
    if (!R) return;
    if (p && inRichmond(p.lat, p.lng)) { me = { lat: p.lat, lng: p.lng, real: true }; R.lat = p.lat; R.lng = p.lng; R.acc = p.acc; renderMarkers(); }
    else { const c = map.getCenter(); R.lat = c.lat; R.lng = c.lng; R.acc = null; R.approx = true; }
    R.addr = await reverseGeocode(R.lat, R.lng); R.locating = false;
    renderLoc(); updateSubmit();
  }
  function closeReport() { closeSheet($('#reportSheet')); scrim.classList.remove('on'); document.body.classList.remove('report-open'); R = null; }
  $('#plusBtn').onclick = () => openReport();
  enableDrag($('#reportSheet'), '.r-head', closeReport);

  function renderReport() {
    const sh = $('#reportSheet');
    if (R.done) return renderDone();
    sh.innerHTML = `
      <div class="grab"></div>
      <div class="r-head"><h2>Quick Report</h2><button class="x" id="rClose" aria-label="Close">${I.x}</button></div>
      <div class="r-body">
        <a class="sos" href="tel:911"><img src="${IC('sos')}" alt=""><div><b>Emergency?</b><small>Life in danger, crime in progress, fire or overdose</small></div><span class="call">Call 911</span></a>
        <div class="r-label">1 · What’s happening?</div>
        <div class="r-grid">${RX.REPORT_TYPES.map((t) => `<button class="r-type ${R.type === t.id ? 'sel' : ''}" data-t="${t.id}" style="--c:${t.color}"><img src="${IC(t.icon)}" alt="">${esc(t.label)}</button>`).join('')}</div>
        <div class="warn" id="rWarn"></div>
        <div class="r-label">2 · Where?</div>
        <div class="r-card" id="rLoc"></div>
        <div class="r-label">3 · Add details <span style="text-transform:none;letter-spacing:0;font-weight:600">(optional)</span></div>
        <div class="tags" id="rTags"></div>
        <div class="photo" style="margin-top:10px">
          <label><input type="file" accept="image/*" capture="environment" id="rCam"><img src="${IC('camera')}" alt="">Take photo</label>
          <label><input type="file" accept="image/*" id="rLib">${I.image}Library</label>
          <div class="photo-prev ${R.photo ? 'show' : ''}" id="rPrev">${R.photo ? `<img src="${R.photo}" alt=""><button id="rPhotoX">×</button>` : ''}</div>
        </div>
        <textarea class="note" id="rNote" placeholder="Add a short note (optional)" style="margin-top:10px">${esc(R.note)}</textarea>
        <div class="box" style="margin-top:10px"><div class="row"><span class="l">Send anonymously</span><label class="switch"><input type="checkbox" id="rAnon" ${R.anon ? 'checked' : ''}><span></span></label></div></div>
      </div>
      <div class="r-submit"><button class="btn red block" id="rSend" disabled>Send Report</button><div class="hint" id="rHint">Pick what’s happening — your location is added automatically</div></div>`;
    $('#rClose').onclick = closeReport;
    $$('.r-type', sh).forEach((b) => (b.onclick = () => { R.type = b.dataset.t; R.tags = []; $$('.r-type', sh).forEach((x) => x.classList.toggle('sel', x === b)); renderTags(); renderWarn(); updateSubmit(); }));
    const onFile = (e) => { const f = e.target.files[0]; if (f) loadPhoto(f); };
    $('#rCam').onchange = onFile; $('#rLib').onchange = onFile;
    $('#rNote').oninput = (e) => (R.note = e.target.value);
    $('#rAnon').onchange = (e) => { R.anon = e.target.checked; st.anon = R.anon; save(); };
    $('#rSend').onclick = submitReport;
    bindPhotoX(); renderLoc(); renderTags(); renderWarn(); updateSubmit();
  }
  function renderTags() {
    const box = $('#rTags'); if (!box) return;
    const t = R.type && typeOf(R.type);
    if (!t) { box.innerHTML = '<span style="color:var(--muted);font-weight:600;font-size:14px;padding:4px 6px">Choose a type above to see quick details</span>'; return; }
    box.innerHTML = t.tags.map((g) => `<button class="tag ${R.tags.includes(g) ? 'sel' : ''}" style="--c:${t.color}">${esc(g)}</button>`).join('') || '<span style="color:var(--muted);font-weight:600;font-size:14px;padding:4px 6px">Add a note or photo below</span>';
    $$('.tag', box).forEach((b) => (b.onclick = () => { const g = b.textContent; R.tags = R.tags.includes(g) ? R.tags.filter((x) => x !== g) : [...R.tags, g]; b.classList.toggle('sel'); renderWarn(); }));
  }
  function renderWarn() {
    const w = $('#rWarn'); if (!w) return;
    const urgent = R.tags.includes('Person unresponsive') || R.tags.includes('Happening now') || R.tags.includes('Break-in attempt');
    if (R.type === 'overdose') {
      w.innerHTML = urgent
        ? '<b>Someone is unresponsive — call 911 now.</b> Stay with them, give naloxone if you have it, and follow the dispatcher’s instructions. <a href="tel:911">Call 911 →</a>'
        : 'If someone is unresponsive, not breathing or turning blue, <a href="tel:911">call 911</a> immediately. For substance use support call HealthLink BC at <a href="tel:811">811</a>.';
      w.classList.add('show');
    } else if (urgent) {
      w.innerHTML = 'If a crime is happening right now, <a href="tel:911">call 911</a>. For non-urgent police matters call Richmond RCMP at <a href="tel:6042781212">604-278-1212</a>.';
      w.classList.add('show');
    } else w.classList.remove('show');
  }
  function renderLoc() {
    const box = $('#rLoc'); if (!box || !R) return;
    box.innerHTML = `
      <div class="loc"><div class="pin"><img src="${IC('pin')}" alt=""></div>
        <div class="a"><b>${R.locating ? 'Finding your location…' : esc(R.addr || 'No location yet')}</b>
        <small>${R.locating ? 'Using GPS' : R.approx ? 'Approximate — tap “Pick on map” to adjust' : R.acc ? `Your location · ±${Math.round(R.acc)} m` : 'Selected location'}</small></div></div>
      <div class="loc-actions">
        <button id="lGps">${I.gps}My location</button>
        <button id="lMap">${I.map}Pick on map</button>
        <button id="lType">${I.keyboard}Type</button>
      </div>
      <input class="addr-input" id="lInput" placeholder="Street address or intersection" autocomplete="off">
      <div class="suggest" id="lSug"></div>`;
    $('#lGps').onclick = () => locateForReport();
    $('#lMap').onclick = startPick;
    $('#lType').onclick = () => { const i = $('#lInput'); i.classList.add('show'); i.focus(); };
    let deb;
    $('#lInput').oninput = (e) => {
      clearTimeout(deb); const q = e.target.value.trim(); if (q.length < 3) { $('#lSug').innerHTML = ''; return; }
      deb = setTimeout(async () => {
        const res = await searchAddress(q + ' Richmond BC');
        const sug = $('#lSug'); if (!sug) return;
        sug.innerHTML = res.length ? res.map((r, i) => `<button data-i="${i}">${esc(r.label)}</button>`).join('') : `<button data-raw="1">Use “${esc(q)}”</button>`;
        $$('button', sug).forEach((b) => (b.onclick = () => {
          if (b.dataset.raw) { R.addr = q + ', Richmond'; const c = map.getCenter(); R.lat ??= c.lat; R.lng ??= c.lng; }
          else { const r = res[+b.dataset.i]; R.lat = r.lat; R.lng = r.lng; R.addr = r.label; }
          R.acc = null; R.approx = false; R.locating = false; renderLoc(); updateSubmit();
        }));
      }, 350);
    };
  }
  function updateSubmit() {
    const b = $('#rSend'); if (!b) return;
    const ok = R.type && R.lat != null && !R.locating;
    b.disabled = !ok;
    $('#rHint').textContent = !R.type ? 'Pick what’s happening — your location is added automatically' : R.locating ? 'Getting your location…' : 'Photo and note are optional';
  }
  function bindPhotoX() { const x = $('#rPhotoX'); if (x) x.onclick = () => { R.photo = null; const p = $('#rPrev'); p.classList.remove('show'); p.innerHTML = ''; }; }
  function loadPhoto(file) {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      const max = 1024, sc = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = img.width * sc; c.height = img.height * sc;
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      R.photo = c.toDataURL('image/jpeg', 0.72); URL.revokeObjectURL(url);
      const p = $('#rPrev'); p.innerHTML = `<img src="${R.photo}" alt=""><button id="rPhotoX">×</button>`; p.classList.add('show'); bindPhotoX();
      toast('Photo attached');
    };
    img.src = url;
  }
  function submitReport() {
    const ref = 'RMD-' + String(Math.floor(1000 + Math.random() * 9000)) + String.fromCharCode(65 + Math.floor(Math.random() * 26));
    const rep = { ref, type: R.type, lat: R.lat, lng: R.lng, addr: R.addr, tags: R.tags, note: R.note.trim(), photo: R.photo, anon: R.anon, ts: Date.now(), status: 'Sent', mine: true, reporter: R.anon ? null : st.name };
    st.myReports.unshift(rep); st.xp += 10; save();
    R.done = rep; renderDone(); renderChips(); renderMarkers(); updateBadge();
  }
  function renderDone() {
    const r = R.done, t = typeOf(r.type);
    $('#reportSheet').innerHTML = `
      <div class="grab"></div>
      <div class="r-head"><h2></h2><button class="x" id="rClose" aria-label="Close">${I.x}</button></div>
      <div class="r-body"><div class="done">
        <div class="big">${I.check}</div>
        <h3>Report sent</h3>
        <p>${esc(t.label)} at <b>${esc(r.addr)}</b>.</p>
        <div class="ref">${esc(r.ref)}</div>
        <p class="xp">+10 XP · Community Guardian</p>
        <p style="font-size:13.5px;color:var(--muted);margin-top:14px">You can track it in Activity. For urgent non-emergency police matters call Richmond RCMP at <a href="tel:6042781212" class="num">604-278-1212</a>. In an emergency always call <a href="tel:911" class="num">911</a>.</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;padding:0 6px">
        <button class="btn green block" id="dnAct">View in Activity</button>
        <button class="btn ghost block" id="dnShare">${I.share}Share report</button>
        <button class="btn ghost block" id="dnDone">Done</button>
      </div></div>`;
    $('#rClose').onclick = closeReport; $('#dnDone').onclick = closeReport;
    $('#dnAct').onclick = () => { closeReport(); switchTab('activity', false, 'mine'); };
    $('#dnShare').onclick = () => share(`Report ${r.ref}`, `${t.label} reported at ${r.addr} (${r.tags.join(', ') || 'no details'}). Ref ${r.ref}.${r.note ? ' Note: ' + r.note : ''}`, `https://www.google.com/maps?q=${r.lat},${r.lng}`);
  }

  /* pick on map */
  let pickT;
  function startPick() {
    $('#reportSheet').classList.remove('open'); scrim.classList.remove('on');
    document.body.classList.add('picking'); $('#pickMode').classList.add('on');
    const c = R.lat != null ? [R.lng, R.lat] : map.getCenter().toArray();
    map.easeTo({ center: c, zoom: 17.2, pitch: 0, bearing: 0, padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 700 });
    $('#pickAddr').textContent = 'Move the map to the exact spot';
    map.on('moveend', onPickMove);
  }
  function onPickMove() { clearTimeout(pickT); pickT = setTimeout(async () => { const c = map.getCenter(); $('#pickAddr').textContent = 'Looking up address…'; $('#pickAddr').textContent = await reverseGeocode(c.lat, c.lng); }, 250); }
  function endPick() { map.off('moveend', onPickMove); document.body.classList.remove('picking'); $('#pickMode').classList.remove('on'); map.easeTo({ pitch: st.tilt ? 54 : 0, bearing: st.tilt ? -18 : 0, zoom: 15.6, duration: 700 }); openSheet($('#reportSheet'), { scrimOn: true }); }
  $('#pickCancel').onclick = endPick;
  $('#pickConfirm').onclick = async () => {
    const c = map.getCenter(); R.lat = c.lat; R.lng = c.lng; R.acc = null; R.approx = false; R.locating = false;
    R.addr = await reverseGeocode(c.lat, c.lng); endPick(); renderLoc(); updateSubmit();
  };

  /* ---------------- menu (filters & layers) ---------------- */
  $('#menuBtn').onclick = () => {
    const L = st.layers;
    const sw = (id, on) => `<label class="switch"><input type="checkbox" data-k="${id}" ${on ? 'checked' : ''}><span></span></label>`;
    $('#menuSheet').innerHTML = `<div class="grab"></div><h3>Map layers</h3><div class="sub">Choose what shows on the satellite map</div>
      <div class="row"><span class="l"><img src="${IC('target')}" alt="">Opportunities</span>${sw('opps', L.opps)}</div>
      <div class="row"><span class="l"><img src="${IC('warning')}" alt="">Community reports</span>${sw('reports', L.reports)}</div>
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
    if (t === 'activity') renderActivity(sub);
    if (t === 'quests') renderQuests();
    if (t === 'profile') renderProfile();
    const p = $('#panel-' + t); p.classList.add('open'); p.scrollTop = 0;
  }
  const backToMap = (fn) => { switchTab('explore'); setTimeout(fn, 250); };

  /* notifications */
  function notifications() {
    const list = [];
    st.myReports.slice(0, 4).forEach((r) => { const s = reportStatus(r); list.push({ ts: r.ts + 60000, icon: IC(typeOf(r.type).icon), text: `Your report <b>${esc(r.ref)}</b> is <b>${s.toLowerCase()}</b>`, sub: r.addr, act: () => backToMap(() => openReportInfo(r)) }); });
    const o = (id) => RX.OPPS.find((x) => x.id === id);
    list.push({ ts: Date.now() - 12 * 60000, av: AV(0), text: '<b>Elizabeth</b> invited you to <b>Coffee Explorer</b>', sub: '23 explorers joined', act: () => backToMap(() => openDetail(o('coffee'))) });
    list.push({ ts: Date.now() - 50 * 60000, av: AV(1), text: '<b>Mei</b> and 12 others are on the <b>Dumpling Trail</b>', sub: 'Group check-ins earn bonus Gold', act: () => backToMap(() => openDetail(o('dumpling'))) });
    list.push({ ts: Date.now() - 3 * 3600000, icon: IC('volunteer'), text: 'New volunteer shift: <b>Holiday Hamper Packing</b>', sub: 'Lansdowne Centre · 33 going', act: () => backToMap(() => openDetail(o('hampers'))) });
    list.push({ ts: Date.now() - 26 * 3600000, icon: IC('job'), text: 'Hiring: <b>Lifeguard / Swim Instructor</b> at Watermania', sub: '$24.10/hr', act: () => backToMap(() => openDetail(o('lifeguard'))) });
    Object.keys(st.completed).forEach((id) => { const x = o(id); if (x) list.push({ ts: st.completed[id], icon: IC('trophy'), text: `You completed <b>${esc(x.title)}</b>`, sub: `+${x.xp} XP · +${x.gold} Gold` }); });
    return list.sort((a, b) => b.ts - a.ts);
  }
  const unreadCount = () => Math.max(0, notifications().length - st.readNotifs);
  function updateBadge() { const n = Math.min(9, unreadCount()); const b = $('#actBadge'); b.textContent = n; b.classList.toggle('hide', n === 0); }

  let actSeg = 'updates';
  function renderActivity(sub) {
    if (sub) actSeg = sub;
    const p = $('#panel-activity'); const notifs = notifications(); const unread = unreadCount();
    const reportItem = (r) => { const t = typeOf(r.type); const s = reportStatus(r); return `<button class="item" data-ref="${esc(r.ref || r.id)}"><div class="ic"><img src="${IC(t.icon)}" alt=""></div><div class="tx"><b>${esc(t.label)}</b><small>${esc(r.addr)}</small><small>${ago(r.ts)}${r.ref ? ' · ' + esc(r.ref) : ''}</small></div><div class="rt"><span class="status ${s}">${s}</span></div></button>`; };
    let body = '';
    if (actSeg === 'updates') body = `<div class="list">${notifs.map((n, i) => `<button class="item" data-n="${i}">${n.av ? `<img class="av-sm" src="${n.av}" alt="">` : `<div class="ic" style="width:40px;height:40px;border-radius:12px"><img src="${n.icon}" alt="" style="width:28px;height:28px"></div>`}<div class="tx"><span class="nt">${n.text}</span><small>${esc(n.sub || '')} · ${ago(n.ts)}</small></div>${i < unread ? '<span class="unread"></span>' : ''}</button>`).join('')}</div>`;
    else if (actSeg === 'mine') body = `<button class="btn red block" id="aNew" style="margin-bottom:12px">${I.plus}New quick report</button><div class="list">${st.myReports.map(reportItem).join('') || '<div class="empty">No reports yet</div>'}</div>`;
    else body = `<div class="list">${communityReports.slice().sort((a, b) => b.ts - a.ts).map(reportItem).join('')}</div>`;
    p.innerHTML = `<div class="p-title"><h1>Activity</h1><img class="logo" src="/assets/richmond-logo.png" alt="City of Richmond"></div>
      <div class="seg"><button data-s="updates" class="${actSeg === 'updates' ? 'on' : ''}">Updates${unread ? ` (${unread})` : ''}</button><button data-s="mine" class="${actSeg === 'mine' ? 'on' : ''}">My Reports</button><button data-s="nearby" class="${actSeg === 'nearby' ? 'on' : ''}">Nearby</button></div>${body}`;
    $$('.seg button', p).forEach((b) => (b.onclick = () => { if (actSeg === 'updates') markRead(); renderActivity(b.dataset.s); }));
    $$('[data-n]', p).forEach((b) => (b.onclick = () => { const n = notifs[+b.dataset.n]; markRead(); n.act && n.act(); }));
    $$('[data-ref]', p).forEach((b) => (b.onclick = () => { const r = [...st.myReports, ...communityReports].find((x) => (x.ref || x.id) === b.dataset.ref); if (r) backToMap(() => { if (filter !== 'reports') setFilter('reports'); setTimeout(() => openReportInfo(r), 950); }); }));
    const nb = $('#aNew', p); if (nb) nb.onclick = () => openReport();
    if (actSeg === 'updates') setTimeout(markRead, 2500);
  }
  function markRead() { st.readNotifs = notifications().length; save(); updateBadge(); }

  let qFilter = 'all', qSearch = '';
  function renderQuests() {
    const p = $('#panel-quests');
    const cats = RX.CATS.filter((c) => c.id !== 'reports');
    p.innerHTML = `<div class="p-title"><h1>Quests</h1><img class="logo" src="/assets/richmond-logo.png" alt="City of Richmond"></div>
      <div class="search">${I.search}<input id="qS" placeholder="Search opportunities in Richmond" value="${esc(qSearch)}"></div>
      <div class="chips-light">${cats.map((c) => `<button data-c="${c.id}" class="${qFilter === c.id ? 'on' : ''}">${c.label}</button>`).join('')}</div>
      <div id="qList"></div>`;
    $$('.chips-light button', p).forEach((b) => (b.onclick = () => { qFilter = b.dataset.c; $$('.chips-light button', p).forEach((x) => x.classList.toggle('on', x === b)); renderQList(); }));
    $('#qS').oninput = (e) => { qSearch = e.target.value; renderQList(); };
    renderQList();
  }
  function renderQList() {
    const q = qSearch.trim().toLowerCase();
    let items = RX.OPPS.filter((o) => (qFilter === 'all' || (qFilter === 'live' ? isLive(o) : o.cat === qFilter)) && (!q || (o.title + ' ' + o.place + ' ' + o.cat).toLowerCase().includes(q)));
    const item = (o) => `<button class="item" data-o="${o.id}"><div class="ic"><img src="${IC(o.icon)}" alt=""></div><div class="tx"><b>${esc(o.title)}</b><small>${esc(o.place)} · ${fmtDist(dist(me, o))}</small><small>${esc(o.pay ? o.pay + ' · ' : '')}${esc(whenText(o))}</small></div><div class="rt">${isLive(o) && !o.anytime ? '<span class="live-b">LIVE</span>' : ''}${st.completed[o.id] ? '<span class="xp-b">✓ Done</span>' : `<span class="xp-b">+${o.xp} XP</span>`}</div></button>`;
    const mine = items.filter((o) => st.joined[o.id] || st.completed[o.id]);
    const rest = items.filter((o) => !st.joined[o.id] && !st.completed[o.id]).sort((a, b) => sortKey(a) - sortKey(b) || dist(me, a) - dist(me, b));
    $('#qList').innerHTML = (mine.length ? `<div class="h-sec"><span>Your quests</span><span>${mine.length}</span></div><div class="list">${mine.map(item).join('')}</div>` : '') +
      `<div class="h-sec"><span>Happening in Richmond</span><span>${rest.length}</span></div><div class="list">${rest.map(item).join('') || '<div class="empty">Nothing matches — try another filter</div>'}</div>`;
    $$('#qList [data-o]').forEach((b) => (b.onclick = () => { const o = RX.OPPS.find((x) => x.id === b.dataset.o); backToMap(() => openDetail(o)); }));
  }

  function renderProfile() {
    const p = $('#panel-profile');
    const lvl = Math.floor(st.xp / 500) + 1, into = st.xp % 500;
    const nDone = Object.keys(st.completed).length, nRep = st.myReports.length;
    const has = (cat) => Object.keys(st.completed).some((id) => RX.OPPS.find((o) => o.id === id)?.cat === cat);
    const badges = [
      ['target', 'Explorer', nDone >= 1], ['library', 'Bookworm', !!st.completed.libpass], ['police', 'Community Guardian', nRep >= 1],
      ['volunteer', 'Volunteer', has('volunteer')], ['coffee', 'Coffee Critic', !!st.completed.coffee], ['food', 'Dumpling Pro', !!st.completed.dumpling],
      ['boat', 'Village Historian', !!st.completed.heritage], ['trophy', 'Level 5', lvl >= 5]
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
      <div class="stats"><div class="stat"><b>${nDone}</b><small>Completed</small></div><div class="stat"><b>${nRep}</b><small>Reports</small></div><div class="stat"><b>${st.gold}</b><small>Gold</small></div></div>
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
      <div class="about"><img src="/assets/richmond-logo.png" alt="City of Richmond">Richmond Explore is a community prototype for Richmond, BC. Listings, people and community reports shown are sample data, and reports you send are saved on this device. In an emergency always call 911.<br><br><button class="btn ghost" id="pReset">${I.trash}Reset app data</button></div>`;
    $('#pName').onchange = (e) => { st.name = e.target.value.trim() || 'Explorer'; save(); };
    $('#pAnon').onchange = (e) => { st.anon = e.target.checked; save(); };
    $('#pTilt').onchange = (e) => { st.tilt = e.target.checked; save(); map.easeTo({ pitch: st.tilt ? 54 : 0, duration: 0 }); };
    $('#pFriends').onchange = (e) => { st.layers.friends = e.target.checked; save(); renderMarkers(); };
    $('#pReset').onclick = () => { if (confirm('Reset your progress and reports on this device?')) { localStorage.removeItem(KEY); location.reload(); } };
  }

  /* iOS home-screen apps can report a viewport shorter than the screen, leaving a dead strip
     at the bottom. Measure the gap and stretch full-screen layers over it. */
  function fixViewport() {
    const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
    let dead = 0;
    if (standalone && isIOS) {
      // measure where fixed "bottom: 0" really lands, instead of trusting innerHeight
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
  if (st.readNotifs == null) { st.readNotifs = Math.max(0, notifications().length - 3); save(); }
  renderChips(); updateBadge();
  setInterval(() => { renderChips(); updateBadge(); }, 60000);
  window.addEventListener('hashchange', openFromHash);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/sw.js').catch(() => {});
})();
