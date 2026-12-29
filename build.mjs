import { build } from 'esbuild';
import { cp, mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import path from 'node:path';
await mkdir('dist', { recursive: true });
await cp('public', 'dist', { recursive: true });
const result = await build({
  entryPoints: { app: 'src/app.jsx' },
  bundle: true,
  minify: true,
  format: 'esm',
  splitting: true,
  chunkNames: 'chunks/[name]-[hash]',
  outdir: 'dist',
  metafile: true,
  jsx: 'automatic',
  platform: 'browser',
  target: ['es2020'],
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'eof',
});
const pkgs = new Set(
  Object.keys(result.metafile.inputs)
    .filter((i) => i.startsWith('node_modules/'))
    .map((i) =>
      i
        .split('/')
        .slice(1, i.startsWith('node_modules/@') ? 3 : 2)
        .join('/'),
    ),
);
for (const p of [
  '@fontsource/anton',
  '@fontsource-variable/caveat',
  '@fontsource-variable/dm-sans',
  '@fontsource-variable/geist-mono',
])
  pkgs.add(p);
let credits = '';
for (const pkg of [...pkgs].sort()) {
  const dir = path.join('node_modules', pkg);
  const name = (await readdir(dir)).find((f) =>
    /^licen[cs]e(\.md|\.txt)?$/i.test(f),
  );
  const meta = JSON.parse(
    await readFile(path.join(dir, 'package.json'), 'utf8'),
  );
  credits +=
    pkg +
    ' ' +
    meta.version +
    '\n' +
    (name
      ? await readFile(path.join(dir, name), 'utf8')
      : meta.license + ' · https://www.npmjs.com/package/' + pkg) +
    '\n\n';
}
await writeFile('dist/vendor/licenses.txt', credits);
for (const f of await readdir('dist/chunks')) {
  if (
    !Object.hasOwn(result.metafile.outputs, 'dist/chunks/' + f) &&
    /^[\w-]+-[A-Z0-9]{8}\.js$/.test(f)
  )
    await (await import('node:fs/promises')).unlink('dist/chunks/' + f);
}
console.log(Object.keys(result.metafile.outputs).join(' '));
