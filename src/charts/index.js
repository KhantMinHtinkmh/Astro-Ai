import { eastIndian } from './east-indian.js';
import { northIndian } from './north-indian.js';
import { southIndian } from './south-indian.js';
import { circular, relax } from './circular.js';
import { bengali } from './bengali.js';

export const generators = {
  'east-indian': eastIndian,
  'north-indian': northIndian,
  'south-indian': southIndian,
  circular,
  bengali,
};

export function renderChart(model) {
  const style = model.style || 'east-indian';
  const draw = generators[style];
  if (!draw) throw new Error(`unknown chart style ${style}`);
  return draw({ ...model, style, size: model.size || 400 });
}

export { relax } from './circular.js';
export { buildChartModel } from './chart-model.js';
export { THEMES, contrast } from './chart-themes.js';
