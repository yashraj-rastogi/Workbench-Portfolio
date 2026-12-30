import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { videos } from '../src/videos.js';
import { checkVideo } from '../video-check.mjs';

test('All featured clips match their declared container', async () => {
  for (const file of Object.values(videos))
    checkVideo(file, await readFile('public/' + file));
});
test('Mislabeled MP4s and broken media fail with actionable errors', async () => {
  const clip = await readFile('public/' + videos.muneemji);
  assert.throws(
    () => checkVideo('muneemji.webm', clip),
    /Rename the file to .mp4/,
  );
  assert.throws(
    () => checkVideo('bad.mp4', Buffer.from('<html>Not found</html>')),
    /Invalid video/,
  );
});

test('Crisis OS ships its full MP4 and WebP cover', async () => {
  assert.equal(videos['crisis-os'], 'assets/crisis-os.mp4');
  const cover = await readFile('public/assets/crisis-os.webp');
  assert.equal(cover.toString('ascii', 8, 12), 'WEBP');
});
