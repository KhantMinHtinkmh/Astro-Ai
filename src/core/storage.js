const memory = new Map();

function bucket() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch { /* private mode */ }
  return null;
}

export function readJson(key, fallback = null) {
  const store = bucket();
  if (!store) return memory.has(key) ? memory.get(key) : fallback;
  const raw = store.getItem(key);
  if (raw == null) return fallback;
  try { return JSON.parse(raw); } catch { return fallback; }
}

export function writeJson(key, value) {
  const store = bucket();
  if (!store) { memory.set(key, value); return; }
  store.setItem(key, JSON.stringify(value));
}

export function readRaw(key) {
  const store = bucket();
  if (!store) return memory.has(key) ? memory.get(key) : null;
  return store.getItem(key);
}

export function writeRaw(key, value) {
  const store = bucket();
  if (!store) { memory.set(key, value); return; }
  store.setItem(key, String(value));
}

export function removeKey(key) {
  const store = bucket();
  if (!store) { memory.delete(key); return; }
  store.removeItem(key);
}
