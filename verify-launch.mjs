import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { publicOrigin } from './metadata.mjs';

const remote = process.argv[2];
const origin = remote
  ? publicOrigin({ SITE_URL: remote })
  : publicOrigin(process.env);
async function read(path) {
  if (!remote)
    return readFile('dist' + (path.endsWith('/') ? path + 'index.html' : path));
  const response = await fetch(origin + path, {
    signal: AbortSignal.timeout(15000),
  });
  assert.equal(response.status, 200, path + ' returned ' + response.status);
  assert.equal(
    new URL(response.url).origin,
    origin,
    'Use the final domain after redirects',
  );
  assert(
    !/noindex/i.test(response.headers.get('x-robots-tag') || ''),
    path + ' is marked noindex',
  );
  return Buffer.from(await response.arrayBuffer());
}
const text = async (path) => (await read(path)).toString();
for (const path of ['/', '/recruiter/']) {
  const html = await text(path);
  assert(html.includes('Yashraj Rastogi'), path + ' has the wrong content');
  if (origin) {
    assert(!html.includes('noindex'), path + ' has noindex');
    assert(
      html.includes('rel="canonical" href="' + origin + path + '"'),
      path + ' has an unexpected canonical URL',
    );
    assert(
      html.includes(
        'property="og:image" content="' + origin + '/assets/workbench.jpg"',
      ),
      'Missing absolute preview image',
    );
  } else assert(html.includes('noindex'), 'Preview must have noindex');
  if (path === '/recruiter/') {
    for (const slug of ['muneemji', 'revguard', 'crisis-os', 'medeasy']) {
      assert(
        html.includes('#work/' + slug + '"'),
        'Missing recruiter link for ' + slug,
      );
      const video = await read('/assets/' + slug + '.webm');
      assert.equal(
        video.subarray(0, 4).toString('hex'),
        '1a45dfa3',
        'Invalid video for ' + slug,
      );
    }
  }
}
assert.equal(
  (await read('/Yashraj-Rastogi-Resume.pdf')).subarray(0, 5).toString(),
  '%PDF-',
);
assert.equal(
  (await read('/assets/workbench.jpg')).subarray(0, 3).toString('hex'),
  'ffd8ff',
);
const robots = await text('/robots.txt');
if (origin) {
  assert(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
  const map = await text('/sitemap.xml');
  for (const path of ['/', '/recruiter/'])
    assert(map.includes('<loc>' + origin + path + '</loc>'));
} else assert(robots.includes('Disallow: /'));
console.log(
  'Launch checks passed for ' +
    (remote || 'local build') +
    ' (' +
    (origin ? 'public' : 'preview') +
    ')',
);
