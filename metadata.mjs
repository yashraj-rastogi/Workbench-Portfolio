export function metadata(template, env) {
  const url =
    env.SITE_URL ||
    (env.VERCEL_ENV === 'production' && env.VERCEL_PROJECT_PRODUCTION_URL
      ? 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL
      : '');
  let html = template;
  if (url) {
    const site = new URL(url);
    if (site.protocol !== 'https:' || site.href !== site.origin + '/')
      throw Error('SITE_URL must be an HTTPS origin');
    const origin = site.origin;
    html = html
      .replace(
        '<meta name="robots" content="noindex, nofollow" />',
        `<link rel="canonical" href="${origin}/" />
 <meta property="og:url" content="${origin}/" />`,
      )
      .replaceAll(
        'content="assets/workbench.jpg"',
        'content="' + origin + '/assets/workbench.jpg"',
      );
  }
  if (env.CONTACT_ENABLED === 'true' && env.RESEND_API_KEY && env.CONTACT_FROM)
    html = html.replace(
      '<html lang="en-IN">',
      '<html lang="en-IN" data-delivery="enabled">',
    );
  const script = env.ANALYTICS_PATH;
  if (url && script) {
    if (!/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\/script\.js$/.test(script))
      throw Error('Use a same-origin analytics path ending in /script.js');
    html = html.replace(
      '</head>',
      `<script>if(!navigator.globalPrivacyControl && navigator.doNotTrack!=='1'){const analytics=document.createElement('script');analytics.src='${script}';document.head.append(analytics)}</script></head>`,
    );
  }
  return html;
}
