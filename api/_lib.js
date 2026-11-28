/* Shared helpers for the Richmond Explore API (Vercel Functions + private Vercel Blob store). */
const crypto = require('crypto');
const { put, get, list, del } = require('@vercel/blob');

const ACCESS = 'private';
const BOUNDS = { s: 49.08, n: 49.24, w: -123.26, e: -122.94 };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const inRichmond = (lat, lng) => typeof lat === 'number' && typeof lng === 'number' && lat > BOUNDS.s && lat < BOUNDS.n && lng > BOUNDS.w && lng < BOUNDS.e;
const clean = (s, max) => String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
const newId = () => crypto.randomUUID();
const refOf = (id) => 'RMD-' + id.replace(/-/g, '').slice(0, 6).toUpperCase();
const isId = (s) => UUID.test(String(s || ''));

async function readJSON(pathname) {
  const r = await get(pathname, { access: ACCESS, useCache: false });
  if (!r || r.statusCode !== 200) return null;
  return JSON.parse(await new Response(r.stream).text());
}
async function writeJSON(pathname, obj) {
  await put(pathname, JSON.stringify(obj), { access: ACCESS, contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true });
}
async function writeFile(pathname, body, contentType) {
  await put(pathname, body, { access: ACCESS, contentType, addRandomSuffix: false, allowOverwrite: true });
}
async function listAll(prefix, max = 2000) {
  const out = []; let cursor;
  do {
    const r = await list({ prefix, cursor, limit: 1000 });
    out.push(...r.blobs); cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor && out.length < max);
  return out;
}
async function readMany(blobs) {
  const rows = await Promise.all(blobs.filter((b) => b.pathname.endsWith('.json')).map((b) => readJSON(b.pathname).catch(() => null)));
  return rows.filter(Boolean);
}
async function remove(pathname) { try { await del(pathname); } catch {} }
async function stream(pathname) {
  const r = await get(pathname, { access: ACCESS, useCache: false });
  return r && r.statusCode === 200 ? r : null;
}

function send(res, code, data, cache = 'no-store') {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', cache);
  res.end(JSON.stringify(data));
}
function storeReady(res) {
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) return true;
  send(res, 503, { error: 'Storage is not connected yet.' });
  return false;
}
function staffOK(req) {
  const key = process.env.STAFF_PASSCODE, got = req.headers['x-staff-key'];
  if (!key || !got) return false;
  const a = Buffer.from(String(got)), b = Buffer.from(key);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch { return {}; }
}

module.exports = { inRichmond, clean, newId, refOf, isId, readJSON, writeJSON, writeFile, listAll, readMany, remove, stream, send, storeReady, staffOK, body };
