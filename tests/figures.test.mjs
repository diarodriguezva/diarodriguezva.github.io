import { test } from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';

// The hybrid locomotion papers show their full Fig. 1 (white-background diagram + photos),
// not just the robot photo, on their paper pages.
for (const slug of ['wheeled-legged-jumping', 'driving-stepping-state-estimation']) {
  test(`${slug} page figure is the full Fig. 1 (white corners)`, async () => {
    const { data, info } = await sharp(`public/papers/${slug}/figure.jpg`).raw().toBuffer({ resolveWithObject: true });
    const px = (x, y) => [...data.subarray((y * info.width + x) * info.channels, (y * info.width + x) * info.channels + 3)];
    for (const [x, y] of [[2, 2], [info.width - 3, 2]]) assert.ok(px(x, y).every((c) => c > 235), `${slug} corner ${x},${y} is ${px(x, y)}`);
  });
}
