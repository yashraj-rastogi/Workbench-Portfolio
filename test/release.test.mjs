import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { metadata } from '../metadata.mjs';
import handler from '../api/contact.js';
const template = await readFile('public/index.html', 'utf8');
test('Production metadata and opt-in analytics keep credentials off the client', () => {
  const preview = metadata(template, {});
  assert.match(preview, /noindex/);
  assert.doesNotMatch(preview, /analytics.src|data-delivery/);
  const html = metadata(template, {
    SITE_URL: 'https://example.org',
    ANALYTICS_PATH: '/monitor/script.js',
    CONTACT_ENABLED: 'true',
    RESEND_API_KEY: 'private-key',
    CONTACT_FROM: 'author@example.org',
  });
  assert.doesNotMatch(html, /noindex|private-key/);
  assert.match(html, /https:\/\/example.org\/assets\/workbench.jpg/);
  assert.match(html, /data-delivery/);
  assert.match(html, /globalPrivacyControl/);
  assert.throws(() =>
    metadata(template, {
      SITE_URL: 'https://example.org',
      ANALYTICS_PATH: '//external.example/script.js',
    }),
  );
});
test('Contact checks the origin and input, fixes the recipient and handles failed delivery', async (t) => {
  const env = process.env;
  const orig = { ...env };
  t.after(() => {
    for (const k of ['CONTACT_ENABLED', 'RESEND_API_KEY', 'CONTACT_FROM']) {
      if (orig[k] === undefined) delete process.env[k];
      else process.env[k] = orig[k];
    }
  });
  const res = {
    setHeader() {},
    status(code) {
      this.code = code;
      return this;
    },
    end() {},
    json() {},
  };
  const req = {
    method: 'POST',
    headers: {
      origin: 'https://example.org',
      host: 'example.org',
      'content-type': 'application/json',
    },
    body: {
      email: 'visitor@example.org',
      name: 'Visitor',
      message: 'Hello',
      to: 'other@example.org',
    },
  };
  const mock = t.mock.method(globalThis, 'fetch', async (url, opts) => {
    assert.equal(url, 'https://api.resend.com/emails');
    assert.deepEqual(JSON.parse(opts.body).to, ['yashrajrastogi7@gmail.com']);
    return Response.json({ id: 'test' });
  });
  process.env.CONTACT_ENABLED = 'false';
  await handler(req, res);
  assert.equal(res.code, 503);
  Object.assign(process.env, {
    CONTACT_ENABLED: 'true',
    RESEND_API_KEY: 'test',
    CONTACT_FROM: 'author@example.org',
  });
  await handler(
    { ...req, headers: { ...req.headers, origin: 'https://other.example' } },
    res,
  );
  assert.equal(res.code, 403);
  await handler({ ...req, body: { ...req.body, email: 'bad' } }, res);
  assert.equal(res.code, 400);
  assert.equal(mock.mock.callCount(), 0);
  await handler(req, res);
  assert.equal(res.code, 202);
  mock.mock.mockImplementation(async () => {
    throw Error();
  });
  await handler(req, res);
  assert.equal(res.code, 502);
});

test('Vercel preview stays private even with inherited production settings', () => {
  const html = metadata(template, {
    VERCEL_ENV: 'preview',
    SITE_URL: 'https://example.org',
    ANALYTICS_PATH: '/stats/script.js',
  });
  assert.match(html, /noindex/);
  assert.doesNotMatch(html, /canonical|analytics.src/);
  const prod = metadata(template, {
    VERCEL_ENV: 'production',
    VERCEL_PROJECT_PRODUCTION_URL: 'example.org',
  });
  assert.match(prod, /rel="canonical" href="https:\/\/example.org\/"/);
});
