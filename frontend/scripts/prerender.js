/* Build-time prerender: renders each public route to static HTML (no browser needed). */
process.env.NODE_ENV = 'test';
process.env.BABEL_ENV = 'test';
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const fs = require('fs');
const path = require('path');
const Module = require('module');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const BUILD = path.join(ROOT, 'build');

const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  if (request.startsWith('@/')) request = path.join(SRC, request.slice(2));
  return origResolve.call(this, request, ...rest);
};
for (const ext of ['.css', '.svg', '.png', '.jpg', '.jpeg', '.webp']) require.extensions[ext] = () => {};

require('@babel/register')({
  presets: [[require.resolve('babel-preset-react-app'), { runtime: 'automatic' }]],
  only: [SRC],
  extensions: ['.js', '.jsx', '.ts', '.tsx'],
  cache: false,
});

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function headTags(route, seo, siteUrl, canonical, image) {
  const robots = seo.noindex ? 'noindex, nofollow' : 'index, follow';
  return [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
  ];
}

function stripHead(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="(description|robots|twitter:title|twitter:description)"[^>]*>/g, '')
    .replace(/<meta property="og:(title|description|url)"[^>]*>/g, '')
    .replace(/<link rel="canonical"[^>]*>/g, '');
}

function injectVerification(html) {
  const code = process.env.REACT_APP_GOOGLE_SITE_VERIFICATION;
  if (!code || html.includes('google-site-verification')) return html;
  return html.replace('<head>', `<head><meta name="google-site-verification" content="${esc(code)}" />`);
}

function cleanMarkup(html) {
  // Drop decorative SVG/test ids (React re-renders them) and Motion's hidden initial styles.
  return html
    .replace(/<svg[\s\S]*?<\/svg>/g, '')
    .replace(/ data-testid="[^"]*"/g, '')
    .replace(/opacity:0;?/g, '')
    .replace(/transform:[^;"]*;?/g, '')
    .replace(/ style=""/g, '');
}

function outFile(route) {
  if (route === '/') return path.join(BUILD, 'index.html');
  return path.join(BUILD, `${route.slice(1)}.html`);
}

async function main() {
  const template = injectVerification(fs.readFileSync(path.join(BUILD, 'index.html'), 'utf8'));
  fs.writeFileSync(path.join(BUILD, 'index.html'), template);

  const React = require('react');
  const { renderToString } = require('react-dom/server');
  const { StaticRouter } = require('react-router-dom');
  const { AppShell } = require(path.join(SRC, 'App.js'));
  const { getSeo, canonicalUrl, SITE_URL, DEFAULT_IMAGE } = require(path.join(SRC, 'components/RouteSEO.js'));
  const { SERVICES } = require(path.join(SRC, 'pages/ServicesPage.js'));
  const { BRAND_PAGES } = require(path.join(SRC, 'data/brandPages.js'));
  const { PRELOAD } = require(path.join(SRC, 'data/preload.js'));
  const api = process.env.REACT_APP_BACKEND_URL;
  try {
    const res = await fetch(`${api}/api/blog`, { signal: AbortSignal.timeout(15000) });
    const list = await res.json();
    if (Array.isArray(list)) {
      PRELOAD.blog = list;
      for (const a of list) PRELOAD.articles[a.slug] = a;
    }
  } catch (e) {
    console.warn(`[prerender] blog fetch failed: ${e.message}`);
  }

  const indexable = [
    '/', '/servicos', '/sobre', '/contato', '/blog', '/vrf-hisense',
    ...SERVICES.filter((s) => s.slug !== 'vrf-hisense').map((s) => `/servicos/${s.slug}`),
    ...BRAND_PAGES.map((b) => `/autorizada/${b.slug}`),
    ...Object.keys(PRELOAD.articles).map((slug) => `/blog/${slug}`),
  ];
  const routes = [...indexable, '/login', '/cadastro'];

  const base = stripHead(template).replace(/<noscript>[\s\S]*?<\/noscript>/, '');
  let ok = 0;
  for (const route of routes) {
    try {
      const body = cleanMarkup(renderToString(
        React.createElement(AppShell, { Router: StaticRouter, routerProps: { location: route } }),
      ));
      const seo = getSeo(route);
      const head = headTags(route, seo, SITE_URL, canonicalUrl(route, seo), DEFAULT_IMAGE).join('');
      const html = base
        .replace('</head>', `${head}</head>`)
        .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
      const file = outFile(route);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, html);
      ok += 1;
    } catch (e) {
      console.warn(`[prerender] ${route} failed: ${e.message}`);
    }
  }

  const today = new Date().toISOString().slice(0, 10);
  const urls = indexable.map((r) => {
    const pr = r === '/' ? '1.0' : r.split('/').length > 2 ? '0.8' : '0.9';
    return `  <url>\n    <loc>${SITE_URL}${r === '/' ? '/' : r}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${pr}</priority>\n  </url>`;
  }).join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  fs.writeFileSync(path.join(BUILD, 'sitemap.xml'), sitemap);
  console.log(`[prerender] ${ok}/${routes.length} routes rendered, sitemap with ${indexable.length} URLs`);
  process.exit(0);
}

main().catch((e) => {
  console.warn(`[prerender] skipped: ${e.stack || e.message}`);
  process.exit(0);
});
