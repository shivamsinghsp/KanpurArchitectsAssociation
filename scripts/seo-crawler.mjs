#!/usr/bin/env node
import { writeFile } from 'node:fs/promises';

export function normalizeUrl(raw, base) {
  try {
    const url = new URL(raw, base);
    if (!['http:', 'https:'].includes(url.protocol)) return null;
    url.hash = '';
    for (const key of [...url.searchParams.keys()]) if (/^(utm_|fbclid|gclid|ref$)/i.test(key)) url.searchParams.delete(key);
    if (url.pathname !== '/') url.pathname = url.pathname.replace(/\/+$/, '');
    return url;
  } catch { return null; }
}
const attr = (tag, name) => {
  const match = tag.match(new RegExp('(?:^|\\s)' + name + '\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27|([^\\s>]+))', 'i'));
  return (match?.[1] ?? match?.[2] ?? match?.[3] ?? '').replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'");
};
const tags = (html, name) => [...html.matchAll(new RegExp('<' + name + '\\b[^>]*>', 'gi'))].map(m => m[0]);
const tagText = (html, name) => {
  const m = html.match(new RegExp('<' + name + '\\b[^>]*>([\\s\\S]*?)<\\/' + name + '\\s*>', 'i'));
  return (m?.[1] ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().replace(/&amp;/gi, '&').replace(/&quot;/gi, '"');
};

export function analyzeHtml(html, pageUrl, status = 200) {
  const title = tagText(html, 'title');
  const metas = tags(html, 'meta');
  const description = metas.find(t => attr(t, 'name').toLowerCase() === 'description');
  const robots = metas.filter(t => attr(t, 'name').toLowerCase() === 'robots').map(t => attr(t, 'content').toLowerCase()).join(',');
  const canonicalTag = tags(html, 'link').find(t => attr(t, 'rel').toLowerCase().split(/\s+/).includes('canonical'));
  const canonical = canonicalTag ? normalizeUrl(attr(canonicalTag, 'href'), pageUrl)?.href ?? null : null;
  const images = tags(html, 'img');
  const links = tags(html, 'a').map(t => attr(t, 'href')).filter(Boolean);
  const h1Count = tags(html, 'h1').length;
  const desc = description ? attr(description, 'content').trim() : '';
  const issues = [];
  if (status >= 400) issues.push({ severity: 'error', code: 'http_error', message: 'HTTP ' + status });
  if (!title) issues.push({ severity: 'error', code: 'missing_title', message: 'Missing title' });
  else if (title.length > 60) issues.push({ severity: 'warning', code: 'long_title', message: 'Title exceeds 60 characters' });
  if (!desc) issues.push({ severity: 'warning', code: 'missing_description', message: 'Missing meta description' });
  else if (desc.length > 160) issues.push({ severity: 'warning', code: 'long_description', message: 'Description exceeds 160 characters' });
  if (!canonical) issues.push({ severity: 'warning', code: 'missing_canonical', message: 'Missing/invalid canonical URL' });
  if (canonical && new URL(canonical).origin !== new URL(pageUrl).origin) issues.push({ severity: 'warning', code: 'external_canonical', message: 'Canonical points to another origin' });
  if (!h1Count) issues.push({ severity: 'warning', code: 'missing_h1', message: 'Missing H1' });
  if (h1Count > 1) issues.push({ severity: 'warning', code: 'multiple_h1', message: 'Multiple H1 headings: ' + h1Count });
  const missingAlt = images.filter(t => !attr(t, 'alt').trim()).length;
  if (missingAlt) issues.push({ severity: 'warning', code: 'images_missing_alt', message: missingAlt + ' image(s) missing alt text' });
  if (/(^|[,\s])noindex([,\s]|$)/.test(robots)) issues.push({ severity: 'info', code: 'noindex', message: 'Page has noindex directive' });
  return { url: pageUrl, status, title, titleLength: title.length, description: desc, descriptionLength: desc.length, canonical, h1Count, imageCount: images.length, imagesMissingAlt: missingAlt, links, issues };
}

async function request(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try { return await fetch(url, { redirect: 'follow', signal: controller.signal, headers: { 'user-agent': 'KAA-SEO-Audit/1.0', accept: 'text/html,application/xhtml+xml,application/xml,text/xml' } }); }
  finally { clearTimeout(timer); }
}
export async function crawlSite(startUrl, { maxPages = 100, concurrency = 4 } = {}) {
  const start = normalizeUrl(startUrl);
  if (!start) throw new Error('A valid HTTP(S) URL is required.');
  maxPages = Math.min(1000, Math.max(1, Number(maxPages) || 100));
  concurrency = Math.min(8, Math.max(1, Number(concurrency) || 4));
  const origin = start.origin, queue = [start.href], queued = new Set(queue), visited = new Set(), pages = [], errors = [];
  let disallowed = [];
  try {
    const r = await request(new URL('/robots.txt', origin));
    if (r.ok) {
      let applies = false;
      for (const line of (await r.text()).split(/\r?\n/)) {
        const clean = line.replace(/#.*/, '').trim(), i = clean.indexOf(':');
        if (i < 0) continue;
        const key = clean.slice(0, i).trim().toLowerCase(), value = clean.slice(i + 1).trim();
        if (key === 'user-agent') applies = value === '*' || /kaa-seo-audit/i.test(value);
        if (key === 'disallow' && applies && value && value !== '/') disallowed.push(value);
      }
    }
  } catch (e) { errors.push({ url: origin + '/robots.txt', message: String(e?.message ?? e) }); }
  const blocked = url => disallowed.some(p => new URL(url).pathname.startsWith(p));
  try {
    const r = await request(new URL('/sitemap.xml', origin));
    if (r.ok) for (const m of (await r.text()).matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)) {
      const u = normalizeUrl(m[1].trim(), origin);
      if (u && u.origin === origin && !queued.has(u.href) && queued.size < maxPages * 3) { queued.add(u.href); queue.push(u.href); }
    }
  } catch (e) { errors.push({ url: origin + '/sitemap.xml', message: String(e?.message ?? e) }); }
  while (queue.length && pages.length < maxPages) {
    const batch = [];
    while (queue.length && batch.length < concurrency && pages.length + batch.length < maxPages) {
      const u = queue.shift();
      if (!visited.has(u) && !blocked(u)) { visited.add(u); batch.push(u); }
    }
    if (!batch.length) continue;
    const results = await Promise.all(batch.map(async url => {
      try {
        const r = await request(url), finalUrl = normalizeUrl(r.url || url)?.href || url;
        if (!/text\/html|application\/xhtml\+xml/i.test(r.headers.get('content-type') || '')) return null;
        const page = analyzeHtml(await r.text(), finalUrl, r.status);
        page.requestedUrl = url; page.redirected = url !== finalUrl;
        page.internalLinks = page.links.map(h => normalizeUrl(h, finalUrl)).filter(u => u && u.origin === origin && !blocked(u.href)).map(u => u.href);
        return page;
      } catch (e) { errors.push({ url, message: String(e?.message ?? e) }); return { url, status: 0, issues: [{ severity: 'error', code: 'fetch_failed', message: String(e?.message ?? e) }] }; }
    }));
    for (const page of results.filter(Boolean)) {
      pages.push(page);
      for (const link of page.internalLinks || []) if (!queued.has(link) && !visited.has(link) && queue.length + pages.length < maxPages * 3) { queued.add(link); queue.push(link); }
    }
  }
  const duplicateGroups = field => {
    const map = new Map();
    for (const p of pages) if (p[field]) map.set(p[field], [...(map.get(p[field]) || []), p.url]);
    return [...map].filter(([, urls]) => urls.length > 1).map(([value, urls]) => ({ value, urls }));
  };
  const duplicateTitles = duplicateGroups('title'), duplicateDescriptions = duplicateGroups('description');
  return {
    generatedAt: new Date().toISOString(), startUrl: start.href,
    summary: { pagesAudited: pages.length, pagesWithErrors: pages.filter(p => p.issues?.some(i => i.severity === 'error')).length, pagesWithWarnings: pages.filter(p => p.issues?.some(i => i.severity === 'warning')).length, fetchErrors: errors.length, duplicateTitleGroups: duplicateTitles.length, duplicateDescriptionGroups: duplicateDescriptions.length },
    pages, duplicateTitles, duplicateDescriptions, fetchErrors: errors,
  };
}
async function main() {
  const args = process.argv.slice(2), url = args.find(a => !a.startsWith('--'));
  if (!url || !/^https?:\/\//i.test(url)) { console.error('Usage: npm run seo:audit -- https://www.kanpurarchitects.in [--max-pages=200] [--json=report.json]'); process.exitCode = 2; return; }
  const max = args.find(a => a.startsWith('--max-pages='))?.split('=')[1];
  const report = await crawlSite(url, { maxPages: max });
  console.log(JSON.stringify(report.summary, null, 2));
  for (const page of report.pages) if (page.issues?.length) console.log('\n' + page.url + '\n' + page.issues.map(i => i.severity.toUpperCase() + ' ' + i.code + ': ' + i.message).join('\n'));
  const output = args.find(a => a.startsWith('--json='));
  if (output) { const path = output.slice(7); await writeFile(path, JSON.stringify(report, null, 2) + '\n'); console.log('Saved ' + path); }
  if (report.summary.pagesWithErrors || report.fetchErrors.length) process.exitCode = 1;
}
if (process.argv[1] && import.meta.url === new URL('file://' + process.argv[1]).href) main().catch(e => { console.error(e); process.exitCode = 1; });
