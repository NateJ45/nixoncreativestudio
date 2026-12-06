// The tier comparison on /services (tierCompareRows in src/data/pricing.ts) only ever re-uses
// each tier's own feature lines. These checks keep it honest when a feature is added or reworded.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tierCompare, tierCompareRows, webTiers } from '../data/pricing.ts';

test('every row has one cell per tier', () => {
  for (const r of tierCompareRows) assert.equal(r.picks.length, webTiers.length, r.row);
});

test('every feature of every tier sits in exactly one cell', () => {
  webTiers.forEach((t, i) => {
    const used = tierCompareRows.flatMap((r) => r.picks[i]);
    const sorted = [...used].sort((a, b) => a - b);
    assert.deepEqual(
      sorted,
      t.features.map((_, j) => j),
      `${t.name}: each feature index once`,
    );
  });
});

test('the cells are the features, word for word', () => {
  for (const r of tierCompare) {
    r.cells.forEach((cell, i) => {
      for (const line of cell) assert.ok(webTiers[i].features.includes(line), line);
    });
  }
});

test('only custom tools are left out of a tier, and Flagship has every row', () => {
  for (const r of tierCompare) {
    const empty = r.cells.some((c) => c.length === 0);
    if (r.row !== 'Custom tools') assert.equal(empty, false, r.row);
    assert.ok(r.cells[webTiers.length - 1].length > 0, `Flagship: ${r.row}`);
  }
});
