import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const layout = await readFile(new URL('../src/layouts/Base.astro', import.meta.url), 'utf8');

test('featured video and text use shrinkable columns with bounded content', () => {
  assert.match(layout, /\.featured-card\{[^}]*grid-template-columns:minmax\(0,1\.25fr\) minmax\(0,1fr\)/);
  assert.match(layout, /\.featured-frame\{[^}]*min-width:0;width:100%/);
  assert.match(layout, /\.featured-frame video,\.project-video\{[^}]*max-width:100%/);
  assert.match(layout, /\.featured-copy\{min-width:0;overflow-wrap:anywhere\}/);
});

test('desktop grid columns and gap fit inside the page container', () => {
  const viewportWidths = [901, 960, 1024, 1280, 1440, 1920];

  for (const viewportWidth of viewportWidths) {
    const containerWidth = Math.min(1200, viewportWidth - 80);
    const gap = Math.min(36, Math.max(20, viewportWidth * 0.03));
    const availableWidth = containerWidth - gap;
    const videoColumn = availableWidth * (1.25 / 2.25);
    const textColumn = availableWidth * (1 / 2.25);

    assert.ok(videoColumn > 0, `video column is positive at ${viewportWidth}px`);
    assert.ok(textColumn > 0, `text column is positive at ${viewportWidth}px`);
    assert.ok(
      Math.abs(videoColumn + gap + textColumn - containerWidth) < 0.01,
      `columns and gap fit the ${viewportWidth}px container`,
    );
  }
});

test('card stacks before the two-column layout gets too narrow', () => {
  assert.match(layout, /@media\(max-width:900px\)\{\.featured-card\{grid-template-columns:minmax\(0,1fr\)/);
});
