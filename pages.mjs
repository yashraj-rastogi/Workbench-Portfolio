import { build } from 'esbuild';
import { createRequire } from 'node:module';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { publicOrigin } from './metadata.mjs';

export async function generatePages(html, env) {
  const origin = publicOrigin(env);
  const result = await build({
    entryPoints: ['src/recruiter.jsx'],
    platform: 'node',
    format: 'cjs',
    bundle: true,
    packages: 'external',
    jsx: 'automatic',
    write: false,
  });
  const mod = { exports: {} };
  new Function('require', 'module', result.outputFiles[0].text)(
    createRequire(import.meta.url),
    mod,
  );
  const content = renderToStaticMarkup(createElement(mod.exports.default));
  const title = 'Yashraj Rastogi | Projects, experience and résumé';
  const head = html
    .slice(0, html.indexOf('</head>'))
    .replace('<head>', '<head><base href="../" />')
    .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
    .replace(
      /property="og:title"\s+content="[^"]*"/,
      'property="og:title" content="' + title + '"',
    )
    .replace(
      /(<meta\s+(?:name="description"|property="og:description")\s+content=")[^"]*"/g,
      '$1Full-Stack &amp; Applied AI Engineer in Lucknow. Review four projects, code, education and experience, or download my résumé."',
    )
    .replace(/<link rel="preload" as="image"[^>]+>/, '')
    .replace(/<script type="module" src="app.js"><\/script>/, '')
    .replace(
      'rel="canonical" href="' + origin + '/"',
      'rel="canonical" href="' + origin + '/recruiter/"',
    )
    .replace(
      'property="og:url" content="' + origin + '/"',
      'property="og:url" content="' + origin + '/recruiter/"',
    );
  await mkdir('dist/recruiter', { recursive: true });
  await writeFile(
    'dist/recruiter/index.html',
    head + '</head><body>' + content + '</body></html>',
  );
  const paths = ['/', '/recruiter/'];
  if (origin) {
    await writeFile(
      'dist/sitemap.xml',
      '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        paths.map((p) => '<url><loc>' + origin + p + '</loc></url>').join('') +
        '</urlset>',
    );
  } else await rm('dist/sitemap.xml', { force: true });
  await writeFile(
    'dist/robots.txt',
    origin
      ? 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n'
      : 'User-agent: *\nDisallow: /\n',
  );
}
