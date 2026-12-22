import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const publicDir = path.join(rootDir, 'public');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function applyRouteMetadata(template, { html, meta }) {
  let output = template.replace('<!--app-html-->', html);

  output = output.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtmlText(meta.title)}</title>`,
  );

  output = output.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`,
  );

  output = output.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtmlAttr(meta.canonical)}" />`,
  );

  output = output.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${escapeHtmlAttr(meta.ogType)}" />`,
  );

  output = output.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`,
  );

  output = output.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`,
  );

  output = output.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtmlAttr(meta.canonical)}" />`,
  );

  output = output.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeHtmlAttr(meta.ogImage)}" />`,
  );

  output = output.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`,
  );

  output = output.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`,
  );

  output = output.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${escapeHtmlAttr(meta.ogImage)}" />`,
  );

  const safeJsonLd = JSON.stringify(meta.jsonLd).replaceAll('</script>', '<\\/script>');
  output = output.replace(
    /<script id="structured-data" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="structured-data" type="application/ld+json">${safeJsonLd}</script>`,
  );

  return output;
}

function buildSitemapXml(routes) {
  const domain = 'https://julhashossain.com';
  const today = new Date().toISOString().split('T')[0];

  const entries = routes
    .map((route) => {
      const loc = route === '/' ? `${domain}/` : `${domain}${route}`;
      const priority = route === '/' ? '1.0' : '0.8';
      const changefreq = route === '/' ? 'monthly' : 'yearly';
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = await fs.readFile(templatePath, 'utf-8');

  const entryPath = path.join(ssrDir, 'entry-server.js');
  const { renderRoute, getAllPrerenderRoutes } = await import(pathToFileURL(entryPath).href);

  const routes = getAllPrerenderRoutes();

  for (const route of routes) {
    const rendered = renderRoute(route);
    const pageHtml = applyRouteMetadata(template, rendered);

    if (route === '/') {
      await fs.writeFile(path.join(distDir, 'index.html'), pageHtml, 'utf-8');
      await fs.writeFile(path.join(distDir, '404.html'), pageHtml, 'utf-8');
    } else {
      const cleanRel = route.replace(/^\/+|\/+$/g, '');
      const targetDir = path.join(distDir, cleanRel);
      await fs.mkdir(targetDir, { recursive: true });
      await fs.writeFile(path.join(targetDir, 'index.html'), pageHtml, 'utf-8');
    }
  }

  const sitemapXml = buildSitemapXml(routes);
  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  await fs.writeFile(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  await fs.rm(ssrDir, { recursive: true, force: true });

  console.log(`Prerendered ${routes.length} static routes and generated sitemap.xml.`);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
