const topics = new Map();

export function on(topic, cb) {
  if (!topics.has(topic)) topics.set(topic, new Set());
  topics.get(topic).add(cb);
  return () => topics.get(topic)?.delete(cb);
}

export function emit(topic, payload) {
  const set = topics.get(topic);
  if (!set) return;
  for (const cb of [...set]) cb(payload);
}
