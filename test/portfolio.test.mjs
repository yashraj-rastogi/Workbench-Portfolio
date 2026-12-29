import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { build } from 'esbuild';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const bundle = await build({
  stdin: {
    contents: "export * from './src/desk'; export * from './src/profile';",
    resolveDir: process.cwd(),
  },
  platform: 'node',
  bundle: true,
  format: 'cjs',
  packages: 'external',
  jsx: 'automatic',
  write: false,
});
const entry = {};
new Function('require', 'module', bundle.outputFiles[0].text)(
  createRequire(import.meta.url),
  entry,
);
const { projects, extras, contact, Desk, Desktop } = entry.exports;
const render = (Component, props = {}) =>
  renderToStaticMarkup(createElement(Component, props));

test('Every desktop shortcut points at an existing section', async () => {
  const html = render(Desktop);
  const sections = (
    await Promise.all(
      ['app', 'archive', 'desk'].map((file) =>
        readFile('src/' + file + '.jsx', 'utf8'),
      ),
    )
  ).join('');
  for (const id of ['work', 'desk', 'awards']) {
    assert.ok(html.includes('href="#' + id + '"'));
    assert.ok(sections.includes('id="' + id + '"'));
  }
  assert.match(html, /Find/);
});

test('Featured disks have unique case links, demos and local media', async () => {
  const ids = projects.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ['muneemji', 'revguard', 'crisis-os', 'voiceguard'])
    assert.ok(ids.includes(id));
  for (const project of projects) {
    assert.ok(project.play && project.summary);
    assert.equal(new URL(project.live).protocol, 'https:');
    if (project.shot)
      assert.ok((await readFile('public/' + project.shot)).length);
  }
});

test('Desk renders all projects and identifies personal work', () => {
  const html = render(Desk);
  for (const view of ['Folders', 'Tapes', 'List'])
    assert.ok(html.includes(view));
  for (const [name, desc, tag, url] of extras) {
    assert.ok(html.includes(name));
    assert.ok(desc && tag);
    assert.equal(new URL(url).protocol, 'https:');
  }
  assert.equal(
    extras.find(([name]) => name === 'Planlyyy')[2],
    'Personal project',
  );
  assert.ok(!html.includes('undefined'));
});

test('Résumé, artwork and font assets ship with the page', async () => {
  const pdf = await readFile('public/' + contact.cv);
  assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
  const html = await readFile('public/index.html', 'utf8');
  const styles = await readFile('public/style.css', 'utf8');
  for (const [, file] of (html + '\n' + styles).matchAll(
    /(?:href="|src="|url\()((?:assets|vendor)\/[^")]+)/g,
  )) {
    assert.ok((await readFile('public/' + file)).length);
  }
});

test('Each selected desk entry displays the matching destination', () => {
  for (const [active, [name, , tag, url]] of extras.entries()) {
    const html = render(Desk, { active });
    const inspector = html.slice(html.indexOf('id="inspector"'));
    assert.ok(inspector.includes(name) && inspector.includes(tag));
    assert.ok(inspector.includes('href="' + url + '"'));
    assert.equal(inspector.includes('Visit app'), name === 'Planlyyy');
  }
});
