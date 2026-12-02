import fs from 'node:fs';

if (!globalThis.window) globalThis.window = globalThis;
const original = globalThis.fetch?.bind(globalThis);
globalThis.fetch = async (url, opts) => {
  const value = String(url);
  if (value.startsWith('file:')) {
    const buf = fs.readFileSync(new URL(value));
    return new Response(buf, { status: 200, headers: { 'content-type': 'application/wasm' } });
  }
  if (original) return original(url, opts);
  throw new Error(`fetch is not available for ${value}`);
};
