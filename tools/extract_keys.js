// Lists every UI string the app can show, so translations can be checked for completeness.
global.window = global; global.self = global;
require('../js/data.js');
const fs = require('fs');
const src = fs.readFileSync(__dirname + '/../js/app.js', 'utf8');
const keys = new Set();
for (const m of src.matchAll(/\bt\('((?:[^'\\]|\\.)*)'/g)) keys.add(m[1].replace(/\\'/g, "'"));
for (const m of src.matchAll(/\b(?:l|KIND_LABEL|EV_STATUS)\s*=\s*\{([^}]*)\}/g)) for (const v of m[1].matchAll(/:\s*'([^']+)'/g)) keys.add(v[1]);
for (const m of src.matchAll(/\['(\w+)', '([^']+)', [^\]]+\]/g)) keys.add(m[2]); // badges
RX.CATS.forEach((c) => { keys.add(c.label); if (c.word) keys.add(c.word); });
RX.REPORT_TYPES.forEach((r) => { keys.add(r.label); r.questions.forEach((q) => { keys.add(q.q); q.opts.forEach((o) => keys.add(o)); }); });
RX.WHEN.forEach((w) => keys.add(w)); RX.EVENT_SIZES.forEach((w) => keys.add(w));
RX.CONTACTS.forEach((c) => keys.add(c.label)); RX.FRIENDS.forEach((f) => keys.add(f.note));
['Very safe', 'Safe', 'Moderate', 'Use caution', 'Received', 'In review', 'In progress', 'Resolved', 'Closed', 'Sent', 'Free', 'Paid', 'Apply by', 'Next session', 'Free career support', 'Event', 'Place'].forEach((k) => keys.add(k));
try { require('../js/places-zh.js'); RX.PLACES.forEach((p) => { (p.cuisine || []).forEach((c) => keys.add(c)); keys.add(p.reason); }); } catch {}
const list = [...keys].filter(Boolean).sort();
fs.writeFileSync(__dirname + '/../i18n/keys.json', JSON.stringify(list, null, 1));
console.log(list.length + ' keys');
