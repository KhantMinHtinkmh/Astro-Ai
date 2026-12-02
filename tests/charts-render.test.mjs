import './helpers/swe-node.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { computeChart } from '../src/engine/kp-chart.js';
import { renderChart, buildChartModel, relax, contrast } from '../src/charts/index.js';

const input = {
  mode: 'natal', name: 'Test', y: 2000, m: 1, d: 1, hh: 10, mm: 0, ss: 0,
  lat: 16.8409, lon: 96.1735, tz: 6.5, ayanamsa: 'kp-new', node: 'mean', yearLen: 365.25,
};

let model;
test('five styles are well-formed and place the golden planets', async () => {
  const chart = await computeChart(input);
  model = buildChartModel(chart, { style: 'north-indian', theme: 'classic', title: 'မူလဇာတာ', rotation: 1 });
  for (const style of ['east-indian', 'north-indian', 'south-indian', 'circular', 'bengali']) {
    const svg = renderChart({ ...model, style });
    assert.match(svg, /viewBox="0 0 400 400"/);
    assert.equal((svg.match(/<svg/g) || []).length, (svg.match(/<\/svg>/g) || []).length);
    assert.match(svg, /လ 15°/);
    assert.match(svg, /စနေ\(ဝ\) 16°/);
    assert.match(svg, /ရာဟု\(ဝ\) 11°/);
    if (style === 'north-indian' || style === 'east-indian') assert.equal((svg.match(/data-house=/g) || []).length, 12);
    if (style === 'south-indian' || style === 'bengali') assert.equal((svg.match(/data-sign=/g) || []).length, 12);
  }
  const north = renderChart({ ...model, style: 'north-indian' });
  for (const [house, ids] of [[2, ['Ju', 'Sa']], [12, ['Ma', 'Ke']], [9, ['Ve']], [8, ['Mo']], [11, ['Su']], [10, ['Me']], [6, ['Ra']]]) {
    const chunk = north.split(`data-house="${house}"`)[1].split('data-house=')[0];
    for (const id of ids) assert.match(chunk, new RegExp(`data-planet="${id}"`));
  }
  const south = renderChart({ ...model, style: 'south-indian' });
  const aries = south.split('data-sign="0"')[1].split('data-sign=')[0];
  assert.match(aries, /data-planet="Ju"/);
  assert.match(aries, /data-planet="Sa"/);
  const aquarius = south.split('data-sign="10"')[1].split('data-sign=')[0];
  assert.match(aquarius, /data-planet="Ma"/);
  const scorpio = south.split('data-sign="7"')[1].split('data-sign=')[0];
  assert.match(scorpio, /data-planet="Ve"/);
  const turned = renderChart({ ...model, style: 'north-indian', rotation: 3 });
  assert.match(turned, /data-house="3"[^>]*data-pos="1"/);
});

test('circular angle and relax gaps', () => {
  const asc = 310.0202;
  const moon = 195.2963;
  const theta = 180 + (moon - asc);
  assert.ok(Math.abs(theta - 65.28) < 0.02, theta);
  const spread = relax([10, 12, 14], 9);
  for (let i = 0; i < spread.length; i += 1) {
    const d = (spread[(i + 1) % spread.length] - spread[i] + 360) % 360;
    assert.ok(d >= 9 - 1e-6);
  }
  assert.ok(spread[0] < spread[1] && spread[1] < spread[2]);
});

test('theme contrast', () => {
  const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
  for (const theme of ['classic', 'midnight', 'lavender', 'emerald']) {
    const block = css.split(`.chart-theme-${theme}`)[1].split('}')[0];
    const text = block.match(/--c-text:(#[0-9a-f]{6})/)[1];
    const card = block.match(/--c-card:(#[0-9a-f]{6})/)[1];
    const retro = block.match(/--c-retro:(#[0-9a-f]{6})/)[1];
    assert.ok(contrast(text, card) >= 4.5, theme);
    assert.ok(contrast(retro, card) >= 3, theme);
  }
});
