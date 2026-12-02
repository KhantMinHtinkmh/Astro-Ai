import { initEphemeris } from './ephemeris.js';

const cancelled = new Set();

async function dispatch(type, payload) {
  if (payload?.ping) return { ok: true, type };
  if (type === 'kp.chart' && payload?.ping) return { ok: true, type };
  if (type === 'test.slow') {
    await new Promise((resolve) => setTimeout(resolve, payload.ms || 2000));
    return { ok: true };
  }
  await initEphemeris();
  const { computeChart } = await import('./kp-chart.js');
  if (type === 'kp.chart') return computeChart(payload);
  if (type === 'kp.horary') {
    const { horaryChart } = await import('./kp-horary.js');
    return horaryChart(payload);
  }
  if (type === 'numerology') {
    const { numerologyCalc } = await import('./numerology.js');
    return numerologyCalc(payload);
  }
  if (type === 'sarodaya') {
    const { sarodaya } = await import('./sarodaya.js');
    return sarodaya(payload);
  }
  if (type === 'msann.calendar') {
    const { toMyanmar } = await import('./myanmar-calendar.js');
    return toMyanmar(payload.y, payload.m, payload.d);
  }
  if (type === 'muhurta.day') {
    const { muhurtaDay } = await import('./muhurta.js');
    return muhurtaDay(payload);
  }
  throw Object.assign(new Error(`unknown task ${type}`), { code: 'UNKNOWN_TASK' });
}

export async function handleMessage(message) {
  const { id, type, payload } = message || {};
  if (type === 'cancel') {
    cancelled.add(id);
    return null;
  }
  if (cancelled.has(id)) {
    cancelled.delete(id);
    return { id, type: 'error', code: 'ABORTED', message: 'aborted' };
  }
  try {
    const data = await dispatch(type, payload);
    return { id, type: 'result', data };
  } catch (error) {
    return { id, type: 'error', code: error.code || 'ENGINE', message: error.message };
  }
}

if (typeof DedicatedWorkerGlobalScope !== 'undefined' && globalThis instanceof DedicatedWorkerGlobalScope) {
  globalThis.onmessage = async (event) => {
    const reply = await handleMessage(event.data);
    if (reply) globalThis.postMessage(reply);
  };
}
