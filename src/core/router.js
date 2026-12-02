const listeners = new Set();

export function parseHash(hash = (typeof location !== 'undefined' ? location.hash : '#home')) {
  const raw = String(hash || '').replace(/^#/, '');
  const [pathPart, queryPart] = (raw || 'home').split('?');
  const path = pathPart || 'home';
  const params = new URLSearchParams(queryPart || '');
  const parts = path.split('/').filter(Boolean);
  const name = parts[0] || 'home';
  const id = parts[1] || null;
  return { hash: `#${path}${queryPart ? `?${queryPart}` : ''}`, path, name, id, parts, params, query: Object.fromEntries(params) };
}

export function navigate(hash, { replace = false } = {}) {
  const next = hash.startsWith('#') ? hash : `#${hash}`;
  if (typeof location === 'undefined') return parseHash(next);
  if (replace) {
    const url = `${location.pathname}${location.search}${next}`;
    history.replaceState(null, '', url);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else if (location.hash === next) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    location.hash = next;
  }
  return parseHash(next);
}

export function back() {
  if (typeof history !== 'undefined') history.back();
}

export function onRoute(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function currentRoute() {
  return parseHash();
}

export function emitRoute() {
  const route = parseHash();
  for (const cb of listeners) cb(route);
  return route;
}

export function startRouter() {
  if (typeof window === 'undefined') return () => {};
  const handler = () => emitRoute();
  window.addEventListener('hashchange', handler);
  if (!location.hash) history.replaceState(null, '', '#home');
  handler();
  return () => window.removeEventListener('hashchange', handler);
}
