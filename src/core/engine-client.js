import { ENGINE_TIMEOUT } from './errors.js';

const cache = new Map();
const CACHE_MAX = 50;
let worker = null;
let seq = 1;
let factory = defaultFactory;

function defaultFactory() {
  return new Worker(new URL('../engine/worker.js', import.meta.url), { type: 'module' });
}

export function setWorkerFactory(next) {
  if (worker) worker.terminate?.();
  worker = null;
  factory = next || defaultFactory;
}

function spawn() {
  worker = factory();
  return worker;
}

function keyOf(type, payload) {
  return `${type}:${JSON.stringify(payload)}`;
}

function remember(key, data) {
  if (cache.has(key)) cache.delete(key);
  cache.set(key, data);
  while (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value);
}

export function run(type, payload = {}, { timeoutMs = 10000, signal, cacheable = true } = {}) {
  const key = keyOf(type, payload);
  if (cacheable && cache.has(key)) return Promise.resolve(cache.get(key));
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(Object.assign(new Error('aborted'), { code: 'ABORTED' }));
      return;
    }
    const id = seq++;
    let current = worker || spawn();
    let settled = false;
    let retried = false;
    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
      current.removeEventListener?.('message', onMessage);
      fn(value);
    };
    const timer = setTimeout(() => {
      try { current.terminate?.(); } catch { /* already gone */ }
      worker = null;
      finish(reject, Object.assign(new Error(ENGINE_TIMEOUT), { code: ENGINE_TIMEOUT }));
    }, timeoutMs);
    function onAbort() {
      current.postMessage?.({ id, type: 'cancel' });
      finish(reject, Object.assign(new Error('aborted'), { code: 'ABORTED' }));
    }
    function onMessage(event) {
      const msg = event.data ?? event;
      if (!msg || msg.id !== id) return;
      if (msg.type === 'error') {
        if (!retried && msg.code === 'CRASH') {
          retried = true;
          try { current.terminate?.(); } catch { /* ignore */ }
          current = spawn();
          current.addEventListener?.('message', onMessage);
          current.onmessage = onMessage;
          current.postMessage({ id, type, payload });
          return;
        }
        finish(reject, Object.assign(new Error(msg.message || msg.code), { code: msg.code }));
        return;
      }
      if (msg.type === 'result') {
        if (cacheable) remember(key, msg.data);
        finish(resolve, msg.data);
      }
    }
    signal?.addEventListener('abort', onAbort, { once: true });
    if (current.addEventListener) current.addEventListener('message', onMessage);
    else current.onmessage = onMessage;
    current.postMessage({ id, type, payload });
  });
}

export function clearEngineCache() {
  cache.clear();
}
